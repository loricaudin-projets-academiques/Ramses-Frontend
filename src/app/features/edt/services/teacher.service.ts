import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import { User } from 'app/features/users/models/user';
import { Role } from 'app/features/users/models/role';
import { CalendarService } from './calendar.service';

@Injectable({
  providedIn: 'root',
})
export class TeacherService extends BaseapiService {

  constructor(private calendarService: CalendarService) {
    super();
    this.baseUrl = this.baseUrl + '/user';
  }

  getAllTeachers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/TEACHER`);
  }

  getAllTeacherSchedules(teachers: User[]) {
    const schedules = []
    for(const teacher of teachers) {
      schedules.push(this.calendarService.getCalendarEvents({id: teacher.id, role: teacher.role}));
    }

    return schedules;
  }
}
