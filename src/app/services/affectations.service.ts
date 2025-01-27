import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Ajustez le modèle selon vos besoins
export interface Affectation {
  id: number;
  enseignantId: number;
  coursId: number;
  heures: number;
  valide: boolean;
  cours?: {
    id: number;
    nom: string;
    type: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AffectationsService {
  // Mettez ici l'URL de votre backend Nest
  private baseUrl = 'http://localhost:3000/affectation';

  constructor(private http: HttpClient) {}

  // Récupérer les affectations validées pour un enseignant
  getValidAffectationsByEnseignant(enseignantId: number): Observable<Affectation[]> {
    return this.http.get<Affectation[]>(`${this.baseUrl}/valide/enseignant/${enseignantId}`);
  }

  // Mettre à jour le champ "valide" d'une affectation
  updateValide(id: number, valide: boolean): Observable<Affectation> {
    return this.http.patch<Affectation>(`${this.baseUrl}/${id}/valide`, { valide });
  }
}
