import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  protected http = inject(HttpClient);
  protected baseUrl= '/api';
  protected headers = new HttpHeaders({
    'Access-Control-Allow-Origin': [this.baseUrl, 'https://cas.univ-lyon1.fr', 'http://localhost:4200'],
  })
  constructor() { }
}
