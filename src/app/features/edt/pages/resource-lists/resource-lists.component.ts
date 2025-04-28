import { Component, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { User } from 'app/features/users/models/user';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { forkJoin } from 'rxjs';

@Component({
	selector: 'app-resource-lists',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './resource-lists.component.html',
	styleUrl: './resource-lists.component.css'
})
export class ResourceListsComponent implements OnInit, OnDestroy {

	constructor(private teacherService: TeacherService) {}

	allTeachers: User[] = [];
	allTeacherCodes: (number | undefined)[] = [];
	subscriptions: Subscription[] = [];
	allSchedules = "";

	ngOnInit(): void {
		this.getTeachers();
	}

	ngOnDestroy(): void {
		for(const subscription of this.subscriptions) {
			subscription.unsubscribe();
		}
	}

	displayTeachers(): User[] {
		return this.allTeachers;
	}

	displaySchedules() {
		return this.allSchedules;
	}

	getTeachers(): void {
		this.teacherService.getAllTeachers().subscribe({
			next: (teachers) => {
				console.log('a')
				console.log(teachers)
				this.allTeachers = teachers;
				this.getTeacherSchedules();
			},
			error: (err) => {
				console.error("Error while fetching teachers : ", err);
			}
		});
	}

	toggleTeacherSelection(code: number | undefined): void {
		const index = this.allTeacherCodes.indexOf(code);

		if (index === -1) {
			this.allTeacherCodes.push(code);
		} else {
			this.allTeacherCodes.splice(index, 1);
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
