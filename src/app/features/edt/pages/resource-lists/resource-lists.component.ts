import { Component, OnInit, OnDestroy, EventEmitter, Output } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { User } from 'app/features/users/models/user';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CalendarOptions } from '@fullcalendar/core/index.js';
import { GroupService } from 'app/features/groups/services/group.service';
import { Group } from 'app/features/groups/models/group';
import { RoomService } from 'app/services/room.service';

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
		private roomService: RoomService) {}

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
		this.teacherService.getAllTeachers().subscribe({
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

	toggleSelection(code: number | undefined): void {
		const index = this.resourceCodes.indexOf(code);

		if (index === -1) {
			this.resourceCodes.push(code);
		} else {
			this.resourceCodes.splice(index, 1);
		}
	}

	getTeacherSchedules(): void {
		this.allSchedules = "";

		const teacherSchedules = this.teacherService.getAllTeacherSchedules(this.allTeachers);

		for(const schedule of teacherSchedules) {
			schedule.subscribe({
				next: (schedules) => {
					for(const schedule of schedules) {
						console.log(schedule)
						this.allSchedules += schedule;
					}
				},
				error: (err) => {
					console.error("Error while fetching all teacher schedules : ", err);
				}
			})
		}
	}
}
