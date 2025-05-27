import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { BaseapiService } from '../../../shared/services/baseapi.service';
import { disponibility } from '../models/disponibility';

@Injectable({
  providedIn: 'root',
})
export class CalendarService extends BaseapiService {
  constructor() {
    super();
  }

  // Appeler le backend pour récupérer les événements
  getCalendarEvents(user: { id: number; roleName: string }): Observable<any[]> {
    //todo role
    return this.http.get<any[]>(`${this.baseUrl}/calendar/events`, {
      params: { id: user.id, role: user.roleName },
      headers: this.headers,
    });
  }

  getCalendarDisponibility(
    lessonId: string,
    startDate: string,
    endDate: string
  ): Promise<disponibility[]> {
    const params = { lessonId, startDate, endDate };
    return firstValueFrom(
      this.http.get<disponibility[]>(`${this.baseUrl}/calendar/disponibility`, {
        params,
      })
    );
  }

  createRequest(body: any): Observable<any> {
    body.start = body.start.toString().replace('T', ' ').replace('Z', '');
    body.end = body.end.toString().replace('T', ' ').replace('Z', '');
    return this.http.post(`${this.baseUrl}/calendar/request`, body, {
      headers: this.headers,
    });
  }

  getBestRoomAndHour(date: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/calendar/best-room`, {
      params: { date: date },
      headers: this.headers,
    });
  }
}
