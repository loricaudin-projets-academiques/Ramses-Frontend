import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ressource } from '../models/ressource.model';
import { BaseapiService } from '../../../shared/services/baseapi.service';

@Injectable({
 providedIn: 'root'
})
export class RessourceService extends BaseapiService {
 private apiUrl = this.baseUrl + "/ressources";

 constructor() {
  super();
 }

 getAll(): Observable<Ressource[]> {
   return this.http.get<Ressource[]>(this.apiUrl);
 }

 getByMaquette(maquetteId: number): Observable<Ressource[]> {
   return this.http.get<Ressource[]>(`${this.apiUrl}?maquetteId=${maquetteId}`);
 }

 getOne(id: number): Observable<Ressource> {
   return this.http.get<Ressource>(`${this.apiUrl}/${id}`);
 }

 create(ressource: Omit<Ressource, 'id'>): Observable<Ressource> {
   return this.http.post<Ressource>(this.apiUrl, ressource);
 }

 update(id: number, ressource: Partial<Ressource>): Observable<Ressource> {
   return this.http.put<Ressource>(`${this.apiUrl}/${id}`, ressource);
 }

 delete(id: number): Observable<void> {
   return this.http.delete<void>(`${this.apiUrl}/${id}`);
 }

 getResourcesByTeacher(teacherId: number): Observable<Ressource[]> {
  return this.http.get<Ressource[]>(`${this.apiUrl}/by-teacher/${teacherId}`);
}

}