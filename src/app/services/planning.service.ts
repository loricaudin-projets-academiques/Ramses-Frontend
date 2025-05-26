import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';

@Injectable({
  providedIn: 'root',
})
export class PlanningService extends BaseapiService {
  private apiUrl = this.baseUrl;

  constructor(
  ) {
    super();
  }


  getHoraires(): Observable<any> {
    return this.http.get(`${this.apiUrl}/horaire`);
  }

  createHoraire(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/horaire`, data);
  }

  checkContraintes(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/horaire/validate`, data);
  }
}
