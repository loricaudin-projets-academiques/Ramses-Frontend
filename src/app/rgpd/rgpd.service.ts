import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RgpdService {
  private baseUrl = 'http://localhost:3000'; // Base URL de ton backend

  constructor(private http: HttpClient) {}

  // **Consent Logs**
  // Récupérer tous les consentements
  getConsentLogs(): Observable<any> {
    return this.http.get(`${this.baseUrl}/consent-logs`);
  }

  // Soumettre un consentement
  submitConsent(consent: { userId: number; consented: boolean; purpose: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/consent-logs`, consent);
  }

  // Mettre à jour un consentement existant
  updateConsent(consentId: number, consent: { consented: boolean; purpose: string }): Observable<any> {
    return this.http.put(`${this.baseUrl}/consent-logs/${consentId}`, consent);
  }

  // Récupérer les consentements pour un utilisateur spécifique
  getConsentsByUser(userId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/consent-logs/${userId}`);
  }

  // **RGPD Logs**
  // Récupérer tous les logs RGPD
  getAllRgpdLogs(): Observable<any> {
    return this.http.get(`${this.baseUrl}/rgpd-logs`);
  }

  // Récupérer les logs RGPD d'un utilisateur spécifique
  getRgpdLogsByUser(userId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/rgpd-logs/${userId}`);
  }

  // Ajouter un log RGPD
  createRgpdLog(log: { userId: number; action: string; details?: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/rgpd-logs`, log);
  }

  // **Gestion des données**
  // Supprimer les données d'un utilisateur (simulé)
  deleteUserData(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/data-management/${userId}`);
  }

  // Récupérer toutes les données d'un utilisateur
  getUserData(userId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/data-management/${userId}`);
  }

  // Supprimer des données spécifiques d'un utilisateur
  deleteSpecificData(userId: number, dataType: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/data-management/${userId}/${dataType}`);
  }
}
