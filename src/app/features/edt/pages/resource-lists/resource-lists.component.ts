import { Component, OnInit, OnDestroy, EventEmitter, Output } from '@angular/core';
import { User } from 'app/features/users/models/user';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CalendarOptions } from '@fullcalendar/core/index.js';
import { GroupService } from 'app/features/groups/services/group.service';
import { Group } from 'app/features/groups/models/group';
import { RoomService } from 'app/features/edt/services/room/room.service';
import { DynamicScheduleService } from 'app/features/edt/services/dynamic-schedule/dynamic-schedule.service';
import { TeacherService } from '../../services/teacher/teacher.service';
import { CurrentScheduleService } from '../../services/current-schedule/current-schedule.service';
import { UserService } from 'app/features/users/services/user.service';

@Component({
	selector: 'app-resource-lists',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './resource-lists.component.html',
	styleUrl: './resource-lists.component.css'
})
export class ResourceListsComponent implements OnInit, OnDestroy {

	constructor(
		private teacherService: TeacherService,
		private groupService: GroupService,
		private roomService: RoomService,
			private userService: UserService,
		
		private dynamicScheduleService: DynamicScheduleService,
		private currentScheduleService: CurrentScheduleService) {}

	subscriptions: Subscription[] = [];

	allTeachers: User[] = [];
	allGroups: Group[] = [];
	allRooms: any[] = [];
	
	allSchedules = "";
	calendarOptions: CalendarOptions = {};

	resourceCodes: (number | undefined)[] = [];

	@Output()
	codesToSearchFor = new EventEmitter<(number | undefined)[]>();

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
		    this.userService.getUsersByRole("Professeur").subscribe({
      next: (data) => {
        this.allTeachers = data
      },
      error: (err) => console.error("Erreur lors de la récupération des enseignants", err)
    });

		// this.teacherService.getAllTeachers().subscribe({
		// 	next: (teachers) => {
		// 		this.allTeachers = teachers;
		// 	},
		// 	error: (err) => {
		// 		console.error("Error while fetching teachers : ", err);
		// 	}
		// });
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
		const index = this.resourceCodes.indexOf(code);

		if (index === -1) {
			this.resourceCodes.push(code);
		} else {
			this.resourceCodes.splice(index, 1);
		}

		this.getSchedules();
	}

	getSchedules(needToExport = false): void {
		if(this.resourceCodes.length > 0) {
			this.dynamicScheduleService.getSchedules(this.resourceCodes.toString()).subscribe({
				next: (schedules) => {
					this.allSchedules = schedules;

					if(needToExport) this.exportSchedules();
					else this.currentScheduleService.updateSchedule(schedules);
				},
				error: (err) => {
					console.error("Error while fetching schedules : ", err);
				}
			});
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
