import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import { RoomType } from '../models/room';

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

  getAvailableRooms(start: Date, end: Date, roomType?: RoomType): Observable<any[]> {
    let params = {}
    if(!roomType){
      params = {
        start: start.toISOString(),
        end: end.toISOString(),
      }
    }
    else{
      params = {
        start: start.toISOString(),
        end: end.toISOString(),
        type: roomType
      }
    }
    return this.http.get<any[]>(`${this.baseUrl}/availability`, { 
      params: params,
      headers: this.headers });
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
