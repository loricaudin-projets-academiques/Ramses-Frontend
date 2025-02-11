import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {BaseapiService} from "../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root',
})
export class CalendarService extends  BaseapiService{

  constructor() {
    super();
  }

  // Appeler le backend pour récupérer les événements
  getCalendarEvents(url: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/calendar/events`, { params: { url }, headers: this.headers });
  }
}
