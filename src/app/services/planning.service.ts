import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlanningService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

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
