// src/app/services/affectation.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Affectation } from 'app/features/affectation/models/affectation.model';

@Injectable({
  providedIn: 'root'
})
export class AffectationService extends BaseapiService {
  constructor(
  ) {
    super();
  }
  private apiUrl = this.baseUrl + "/affectations";


  getByRessource(ressourceId: number): Observable<Affectation[]> {
    return this.http.get<Affectation[]>(`${this.apiUrl}?ressourceId=${ressourceId}`);
  }

  getByEnseignant(enseignantId: number): Observable<Affectation[]> {
    return this.http.get<Affectation[]>(`${this.apiUrl}?enseignantId=${enseignantId}`);
  }

  create(affectation: Omit<Affectation, 'id'>): Observable<Affectation> {
    return this.http.post<Affectation>(this.apiUrl, affectation);
  }

  update(id: number, affectation: Partial<Affectation>): Observable<Affectation> {
    return this.http.put<Affectation>(`${this.apiUrl}/${id}`, affectation);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}