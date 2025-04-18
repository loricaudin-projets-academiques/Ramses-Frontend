import { Component, OnInit, OnDestroy } from '@angular/core';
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

	ngOnInit(): void {
		this.getTeachers();
	}

	ngOnDestroy(): void {
		for(const subscription of this.subscriptions) {
			subscription.unsubscribe();
		}
	}

	getTeachers(): void {
		this.teacherService.getAllTeachers().subscribe({
			next: (teachers) => {
				console.log(teachers)
				this.allTeachers = teachers;
			},
			error: (err) => {
				console.error("Error while fetching teachers : ", err);
			}
		});
	}

	displayTeachers(): User[] {
		return this.allTeachers;
	}

	toggleTeacherSelection(code: number | undefined): void {
		const index = this.allTeacherCodes.indexOf(code);

		if (index === -1) {
			this.allTeacherCodes.push(code);
		} else {
			this.allTeacherCodes.splice(index, 1);
		}
	}

	getTeacherSchedules() {
		const teacherSchedules = this.teacherService.getAllTeacherSchedules(this.allTeachers);

		let e = "A ";
		forkJoin(teacherSchedules).subscribe(schedules => {
			const a = schedules.flat(Infinity);
			e += a.toString()
		})

		return e
	}
}
