import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { User } from 'app/features/users/models/user';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'app-resource-lists',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './resource-lists.component.html',
	styleUrl: './resource-lists.component.css'
})
export class ResourceListsComponent implements OnInit {

	constructor(private teacherService: TeacherService) {}

	allTeachers: User[] = [];
	allTeacherCodes: number[] = [];

	ngOnInit(): void {
		this.getTeachers();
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

	toggleTeacherSelection(code: number): void {
		const index = this.allTeacherCodes.indexOf(code);

		if (index === -1) {
			this.allTeacherCodes.push(code);
		} else {
			this.allTeacherCodes.splice(index, 1);
		}
	}

	getTeacherSchedules(): void {
		this.teacherService.get
	}
}
