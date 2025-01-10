import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EnseignantService {
  private baseUrl = 'http://localhost:3000/enseignant'; 

  constructor(private http: HttpClient) {}

  // Récupérer tous les enseignants
  getAllEnseignants(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  // Récupérer un enseignant par ID
  getEnseignantById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  // Récupérer les horaires d'un enseignant
  getHorairesByEnseignantId(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}/horaires`);
  }

  // Récupérer les disponibilités d'un enseignant
  getDisponibilitesByEnseignantId(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}/disponibilites`);
  }
}
