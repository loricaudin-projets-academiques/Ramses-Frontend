import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Maquette } from '../models/maquette.model';
import { BaseapiService } from '../../../shared/services/baseapi.service';


@Injectable({
  providedIn: 'root'
})
export class MaquetteService extends BaseapiService {

  private apiUrl = this.baseUrl + "/maquettes";

  findAll() {
    return this.http.get<Maquette[]>(this.apiUrl);
  }

  constructor() {
    super();
   }

  getAll(): Observable<Maquette[]> {
    return this.http.get<Maquette[]>(this.apiUrl);
  }

  getOne(id: number): Observable<Maquette> {
    return this.http.get<Maquette>(`${this.apiUrl}/${id}`);
  }

  create(maquette: Omit<Maquette, 'id'>): Observable<Maquette> {
    return this.http.post<Maquette>(this.apiUrl, maquette);
  }

  update(id: number, maquette: Partial<Maquette>): Observable<Maquette> {
    return this.http.put<Maquette>(`${this.apiUrl}/${id}`, maquette);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}