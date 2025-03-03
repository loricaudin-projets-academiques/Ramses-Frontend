// src/app/features/schedule/service/schedule.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseapiService } from '../../../shared/services/baseapi.service';

export interface ValidatedHours {
  CM: number;
  TD: number;
  TP: number;
}
export interface ResourceValidatedHours {
  resource: {
    id: number;
    code: string;
    nom: string;
    description?: string;
    heuresCM: number;
    heuresTD: number;
    heuresTP: number;
  };
  validatedHours: {
    CM: number;
    TD: number;
    TP: number;
  };
}

export interface Session {
  id: number;
  courseName: string;
  startTime: string;
  endTime: string;
 
}

@Injectable({
  providedIn: 'root'
})

export class ScheduleService extends BaseapiService {
    private apiUrl = this.baseUrl + "/schedules";

  constructor() {
    super();
  }

  getValidatedHours(teacherId: number, resourceId: number): Observable<ValidatedHours> {
    return this.http.get<ValidatedHours>(`${this.apiUrl}/validated/${teacherId}/resource/${resourceId}`);
  }

  validateSessions(sessionIds: number[]): Observable<{ validatedCount: number }> {
    return this.http.post<{ validatedCount: number }>(`${this.apiUrl}/validate`, { sessionIds });
  }

  getPendingSessions(teacherId: number): Observable<Session[]> {
    return this.http.get<any[]>(`${this.apiUrl}/pending/teacher/${teacherId}`);
  }

  getAllValidatedHoursByProfessor(teacherId: number): Observable<ResourceValidatedHours[]> {
    return this.http.get<ResourceValidatedHours[]>(`${this.apiUrl}/validated/professor/${teacherId}/all`);
  }

  
}
