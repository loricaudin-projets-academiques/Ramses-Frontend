import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from 'app/features/users/models/user';
import { BaseapiService } from '@shared/services/baseapi.service';
import { CalendarService } from '../calendar/calendar.service';

@Injectable({
  providedIn: 'root',
})
export class TeacherService extends BaseapiService {

  constructor(private calendarService: CalendarService, ) {
    super();
    this.baseUrl = this.baseUrl + '/user';
  }

  getAllTeachers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/TEACHER`);
  }

  getAllTeacherSchedules(teachers: User[]) {
    const schedules = []
    for(const teacher of teachers) {
      schedules.push(this.calendarService.getCalendarEvents({id: teacher.id, roleName: "Admin"}));
    }

    return schedules;
  }
}
