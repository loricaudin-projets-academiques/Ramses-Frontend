import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {BaseapiService} from "../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root',
})
export class RoomService extends BaseapiService {

  constructor() {
    super();
    this.baseUrl = this.baseUrl + '/room';
  }

  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}`, {
      headers: this.headers
    });
  }

  getRoom(resourceid: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}`, { params: { resourceid }, headers: this.headers });
  }

  makeStats(resourceid: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/stats/${resourceid}`, {
      headers: this.headers
    });
  }
}
