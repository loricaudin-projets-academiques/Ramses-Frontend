import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BaseapiService {
  protected http = inject(HttpClient);
  protected baseUrl = (window as any).env?.API_URL || 'http://localhost:3000';
  protected headers = new HttpHeaders({});
  constructor() { }
}
