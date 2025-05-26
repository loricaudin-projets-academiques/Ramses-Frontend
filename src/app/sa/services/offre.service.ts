import { Injectable } from '@angular/core';
import { Offre } from '../models/offer-model';
import {BaseapiService} from "../../shared/services/baseapi.service";
import {EMPTY, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class OffreService extends BaseapiService{
    loading: boolean = false;
    errorMessage: string | undefined;
  constructor() {
    super();
  }

  private offreUrl = this.baseUrl + "/offers";

  getOffresByStudent(): Observable<any[]> {
    return this.http.get<Offre[]>(`${this.offreUrl}/student`, {
      headers: this.headers
    });
  }

  getAllOffres(): Observable<Offre[]> {
    return this.http.get<Offre[]>(`${this.offreUrl}`, {
      headers: this.headers
    });
  }

  createOffer(offerData: any): Observable<Offre> {
    return this.http.post<Offre>(`${this.offreUrl}`, offerData, { headers: this.headers });
  }

  deleteOffer(offerId: number): Observable<Offre> {
    return this.http.delete<Offre>(`${this.offreUrl}/${offerId}`, { headers: this.headers });
  }

  updateOffer(offerId: number, offerData: any): Observable<Offre> {
    return this.http.put<Offre>(`${this.offreUrl}/${offerId}`, offerData, { headers: this.headers });
  }

  getOfferById(offerId: number): Observable<Offre> {
    return this.http.get<Offre>(`${this.offreUrl}/${offerId}/details`, { headers: this.headers });
  }



}
