import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseapiService } from "../../../../shared/services/baseapi.service";
import ICAL from "ical.js";
import { Role } from 'app/features/users/models/role';

@Injectable({
  providedIn: 'root',
})
export class CalendarService extends BaseapiService {

  constructor() {
    super();
  }

  // Appeler le backend pour récupérer les événements
  getCalendarEvents(user: {id: string; roleName: string}): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/calendar/events`, { params: { 'id': user.id, 'role': user.roleName }, headers: this.headers });
  }

  createRequest(body: any): Observable<any> {
    body.start = body.start.toString().replace('T', ' ').replace('Z', '');
    body.end = body.end.toString().replace('T', ' ').replace('Z', '');
    return this.http.post(`${this.baseUrl}/calendar/request`, body, { headers: this.headers });
  }

  getBestRoomAndHour(date: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/calendar/best-room`, { params: { 'date': date }, headers: this.headers });
  }

  parseICS(icsData: string): any[] {
    if(icsData === "") return [];

    try {
        const jcalData = ICAL.parse(icsData);
        const comp = new ICAL.Component(jcalData);
        const vevents = comp.getAllSubcomponents('vevent');
        const events: any[] = [];

        vevents.forEach((vevent) => {
            const startProp = vevent.getFirstPropertyValue('dtstart');
            const endProp = vevent.getFirstPropertyValue('dtend');

            if (!startProp || !endProp) {
                console.warn("Événement sans dates trouvées :", vevent);
                return;
            }
            let start = startProp.toString();
            let end = endProp.toString();

            const summary = vevent.getFirstPropertyValue('summary') || 'No title';
            const location = vevent.getFirstPropertyValue('location') || 'No location';
            const description = vevent.getFirstPropertyValue('description') || 'No description';

            events.push({
                title: summary,
                start: start.toString(),
                end: end.toString(),
                location,
                description: description,
            });
        });
        console.log('les events         ', events)
        return events;
    } catch (error) {
        console.error("Erreur lors du parsing du fichier ICS :", error);
        return [];
    }
  }
}
