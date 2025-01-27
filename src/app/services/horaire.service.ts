import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HoraireService {
  private baseUrl = 'http://localhost:3000/horaire';

  constructor(private http: HttpClient) {}

  // Récupérer tous les horaires
  getAllHoraires(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  // Valider un horaire
  validateHoraire(horaireId: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${horaireId}/valider`, {});
  }
}
