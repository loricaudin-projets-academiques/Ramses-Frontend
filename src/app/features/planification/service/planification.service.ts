import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Planification } from '../models/planification.model';
import { BaseapiService } from '../../../shared/services/baseapi.service';
import { Ressource } from '../../ressource/models/ressource.model';

@Injectable({
 providedIn: 'root'
})
export class PlanificationService extends BaseapiService {
 private apiUrl = this.baseUrl + "/planifications";

 constructor() { super();}

 getByRessource(ressourceId: number): Observable<Planification[]> {
   return this.http.get<Planification[]>(`${this.apiUrl}?ressourceId=${ressourceId}`);
 }

 getBySemaine(semaine: number): Observable<Planification[]> {
   return this.http.get<Planification[]>(`${this.apiUrl}?semaine=${semaine}`);
 }

 create(planification: Omit<Planification, 'id'>): Observable<Planification> {
   return this.http.post<Planification>(this.apiUrl, planification);
 }

 update(id: number, planification: Partial<Planification>): Observable<Planification> {
   return this.http.put<Planification>(`${this.apiUrl}/${id}`, planification);
 }

 delete(id: number): Observable<void> {
   return this.http.delete<void>(`${this.apiUrl}/${id}`);
 }

 
}