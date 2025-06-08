import { Component, OnInit, OnDestroy, EventEmitter, Output, WritableSignal } from '@angular/core';
import { User } from 'app/features/users/models/user';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CalendarOptions } from '@fullcalendar/core/index.js';
import { GroupService } from 'app/features/groups/services/group.service';
import { Group } from 'app/features/groups/models/group';
import { RoomService } from 'app/features/edt/services/room/room.service';
import { DynamicScheduleService } from 'app/features/edt/services/dynamic-schedule/dynamic-schedule.service';
import { CurrentScheduleService } from '../../services/current-schedule/current-schedule.service';
import { UserService } from 'app/features/users/services/user.service';
import ICAL from "ical.js";
import { Lesson } from '../../models/lesson';
import { randomUUID } from 'crypto';

@Component({
	selector: 'app-resource-lists',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './resource-lists.component.html',
	styleUrl: './resource-lists.component.css'
})
export class ResourceListsComponent implements OnInit, OnDestroy {

	constructor(
		private groupService: GroupService,
		private roomService: RoomService,
		private dynamicScheduleService: DynamicScheduleService,
		private currentScheduleService: CurrentScheduleService,
		private userService: UserService,
	) {}

	subscriptions: Subscription[] = [];

	allTeachers: User[] = [];
	allGroups: Group[] = [];
	allRooms: any[] = [];
	
	allSchedules = "";
	calendarOptions: CalendarOptions = {};

	resourceCodes: WritableSignal<number[]> = this.dynamicScheduleService.ressourceCodes

	@Output()
	codesToSearchFor = new EventEmitter<(number | undefined)[]>();

	@Output()
	selectedCalendars = new EventEmitter<any[]>();

	ngOnInit(): void {
		this.getTeachers();
		this.getGroups();
		this.getRooms();
	}

	ngOnDestroy(): void {
		for(const subscription of this.subscriptions) {
			subscription.unsubscribe();
		}
	}

	displayTeachers(): User[] {
		return this.allTeachers;
	}

	displayGroups(): Group[] {
		return this.allGroups;
	}

	displayRooms(): any[] {
		return this.allRooms;
	}

	getTeachers(): void {
		this.userService.getUsersByRole('Professeur').subscribe({
			next: (teachers) => {
				this.allTeachers = teachers;
			},
			error: (err) => {
				console.error("Error while fetching teachers : ", err);
			}
		});
	}

	getGroups(): void {
		this.groupService.getAllGroups().subscribe({
			next: (groups) => {
				this.allGroups = groups;
			},
			error: (err) => {
				console.error("Error while fetching groups : ", err);
			}
		})
	}

	getRooms(): void {
		this.roomService.getRooms().subscribe({
			next: (rooms) => {
				this.allRooms = rooms;
			},
			error: (err) => {
				console.error("Error while fetching rooms : ", err);
			}
		})
	}

	updateSelection(code: number | undefined): void {
		if(code){
			const index = this.resourceCodes().indexOf(code);
	
			if (index === -1) {
				this.resourceCodes().push(code);
			} else {
				this.resourceCodes().splice(index, 1);
			}

			this.getSchedules();
		}
	}

	formateDate(date: string) {
        let new_date = "";
        let str_hour = "";
        const tabdate = date.split("T");
        const tabhour = tabdate[1].split(":");
        const temp_hour = Number(tabhour[0]) + 1;

        if (temp_hour < 10) {
            str_hour = "0" + temp_hour.toString();
        } else {
            str_hour = temp_hour.toString();
        }

        const hour = str_hour + ":" + tabhour[1];
        new_date = tabdate[0] + " " + hour;
        return new_date;
    }

	getSchedules(needToExport = false): void {
		if(this.resourceCodes().length > 0) {
			this.dynamicScheduleService.getSchedules(this.resourceCodes().toString()).subscribe((schedules) => {
					const listresource : string[] = []
        			let res: any[] | null = null;
					try {
						const jcalresult = ICAL.parse(schedules);
						const component = new ICAL.Component(jcalresult);
						res = component.getAllSubcomponents("vevent").map((vevent, ind) => {
							const event = new ICAL.Event(vevent);
							const uid = event.uid;
							const start_date = this.formateDate(event.startDate.toString());
							const end_date = this.formateDate(event.endDate.toString());
							const description = event.description.split("(")[0];
							const location = event.location.toUpperCase();
							let numCol = 0;
							listresource.forEach((e, ind) => {
								const last_caractere = e.slice(-1, e.length);
								if (last_caractere == "A" || last_caractere == "B") {
									e = e.slice(0, -1);
								}
								if (e.includes("ASPE")) {
									e = "Année Spéciale";
									if (description.includes(e)) {
										numCol = ind % 12; // 12 est le nombre de couleur dispo dans le calendrier
									}
								} else {
									if (description.includes(e.toUpperCase())) {
										numCol = ind % 12; // 12 est le nombre de couleur dispo dans le calendrier
									}
									if (location.includes(e.toUpperCase())) {
										numCol = ind % 12;
									}
								}
							});
							const lines = description.split("\n").filter(Boolean);
							const group = lines[0];
							const teacher = lines[1];

							return {
								id: uid,
								title: event.summary,
								start: start_date,
								end: end_date,
								extendedProps: {
								location:
									event.location,
								description: teacher
								}
							};
						});
					} catch (e) {
						res = null;
					}
					this.allSchedules = schedules;
					this.selectedCalendars.emit(res??undefined)

					if(needToExport) this.exportSchedules();
					else this.currentScheduleService.updateSchedule(schedules);

					console.log(res)
					return res
				}
			);
		} else {
			this.selectedCalendars.emit(undefined)
		}
	}

	async exportSchedules() {
		const schedules = this.allSchedules;

		const scheduleAsBlob = new Blob([schedules]);
		const schedUrl = URL.createObjectURL(scheduleAsBlob);

		const a = document.createElement("a");
		a.download = "RAMSEScal.ics";
		a.href = schedUrl;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(schedUrl);
	}
}
