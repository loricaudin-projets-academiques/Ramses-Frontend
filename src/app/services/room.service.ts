import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';

@Injectable({
  providedIn: 'root',
})
export class RoomService extends BaseapiService {

    constructor(
    ) {
      super();
    }
    private apiUrl = this.baseUrl + "/room";
  

  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  getRoom(resourceid: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}`, { params: { resourceid } });
  }

  makeStats(resourceid: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/stats/${resourceid}`);
  }
}
