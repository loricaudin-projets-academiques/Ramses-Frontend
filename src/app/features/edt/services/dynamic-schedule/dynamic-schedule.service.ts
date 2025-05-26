import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DynamicScheduleService extends BaseapiService{

  constructor() {
    super();
  }

  getSchedules(resourceCodes: string): Observable<string> {
    return this.http.post(`${this.baseUrl}/dynamic-schedule/${resourceCodes}`, {headers: this.headers}, {responseType: 'text'}); 
  }

}
