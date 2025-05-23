import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';

@Injectable({
  providedIn: 'root',
})
export class RoomService extends BaseapiService {

  constructor() {
    super();
  }
  
  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/room`, {
      headers: this.headers
    });
  }

  getRoom(resourceId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${resourceId}`, {
      headers: this.headers
    });
  }

  makeStats(resourceid: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/stats/${resourceid}`, {
      headers: this.headers
    });
  }
}
