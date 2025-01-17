import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // Appeler le backend pour récupérer les événements
  getCalendarEvents(url: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/calendar/events`, { params: { url } });
  }
}
