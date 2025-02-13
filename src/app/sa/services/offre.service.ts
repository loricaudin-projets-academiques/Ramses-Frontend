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
}
