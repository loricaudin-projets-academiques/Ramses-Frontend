import { Injectable } from '@angular/core';
import { OffreModel } from '../models/offre-model';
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
    return this.http.get<OffreModel[]>(`${this.offreUrl}/student`, {
      headers: this.headers
    });
  }

  getAllOffres(): Observable<OffreModel[]> {
    return this.http.get<OffreModel[]>(`${this.offreUrl}`, {
      headers: this.headers
    });
  }

  createOffer(offerData: any): Observable<OffreModel> {
    return this.http.post<OffreModel>(`${this.offreUrl}`, offerData, { headers: this.headers });
  }

  deleteOffer(offerId: number): Observable<OffreModel> {
    return this.http.delete<OffreModel>(`${this.offreUrl}/${offerId}`, { headers: this.headers });
  }

  updateOffer(offerId: number, offerData: any): Observable<OffreModel> {
    return this.http.put<OffreModel>(`${this.offreUrl}/${offerId}`, offerData, { headers: this.headers });
  }

  getOfferById(offerId: number): Observable<OffreModel> {
    return this.http.get<OffreModel>(`${this.offreUrl}/${offerId}/details`, { headers: this.headers });
  }



}
