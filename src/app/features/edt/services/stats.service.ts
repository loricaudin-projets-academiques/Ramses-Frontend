import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';

export interface CourseByClass {
  title: string;
  hours: number;
}

export interface HoursByGroup {
  groupId: number;
  groupName: string;
  hours: number;
}

export interface HoursByTeacher {
  teacherId: number | null;
  teacherName: string;
  hours: number;
}

export interface ProfessorStatistics {
  totalHours: number;
  absenceHours: number;
  coursesByClass: CourseByClass[];
  hoursByGroup: HoursByGroup[];
}

export interface Professor {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  statistics: ProfessorStatistics;
}

export interface RoomStatistics {
  totalHours: number;
  hoursByGroup: HoursByGroup[];
  hoursByTeacher: HoursByTeacher[];
}

export interface Room {
  id: number;
  name: string;
  type: string;
  statistics: RoomStatistics;
}

@Injectable({
  providedIn: 'root',
})
export class StatsService extends BaseapiService {
  constructor() {
    super();
    this.baseUrl = this.baseUrl + '/statistiques';
  }

  getProfessorsStatistics(search?: string): Observable<Professor[]> {
    const params = {} as { search?: string };
    if (search && search !== 'undefined') params.search = search;

    return this.http.get<Professor[]>(`${this.baseUrl}/professors`, {
      headers: this.headers,
      params,
    });
  }

  getRoomsStatistics(): Observable<Room[]> {
    return this.http.get<Room[]>(`${this.baseUrl}/rooms`, {
      headers: this.headers,
    });
  }
}
