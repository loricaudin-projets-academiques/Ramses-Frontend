import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BaseapiService {
  protected http = inject(HttpClient);
  protected baseUrl = '/api';
  protected headers = new HttpHeaders({
    'Access-Control-Allow-Origin': [
      this.baseUrl,
      'https://cas.univ-lyon1.fr',
      'http://localhost:4200',
    ],
  });
  constructor() {}

  test(data: any) {
    return this.http.post(`${this.baseUrl}/admin/users/csv`, data, {
      headers: this.headers,
    });
  }
}
