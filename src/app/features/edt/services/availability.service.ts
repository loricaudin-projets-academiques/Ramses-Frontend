import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { firstValueFrom } from 'rxjs';
import { Availability } from '../model/availabilitie.type';

@Injectable({
  providedIn: 'root',
})
export class AvailabilityService extends BaseapiService {
  private prefix = '/availability';

  constructor() {
    super();
  }

  saveAvailability(userId: number, availability: Availability[]): Promise<any> {
    return firstValueFrom(
      this.http.put(
        `${this.baseUrl}${this.prefix}/save/${userId}`,
        availability,
        { headers: this.headers }
      )
    );
  }

  getAvailabilityByTeacher(userId?: number): Promise<any> {
    if (!userId) {
      return firstValueFrom(
        this.http.get(`${this.baseUrl}${this.prefix}/teacher`, {
          headers: this.headers,
        })
      );
    } else {
      return firstValueFrom(
        this.http.get(`${this.baseUrl}${this.prefix}/teacher/${userId}`, {
          headers: this.headers,
        })
      );
    }
  }
}
