import { Injectable } from '@angular/core';
import { Observable, map, catchError, of } from 'rxjs';
import { ConsentModel } from '../../models/consent.model';
import { UpdateConsentModel } from '../../models/update-consent.model';
import { RgpdLogService } from '../rgpd-log/rgpd-log.service';
import {BaseapiService} from "../../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class ConsentService extends BaseapiService {

  private consentList: ConsentModel[] = []
  private newConsentList: ConsentModel[] = [];

  constructor(
    private rgpdLogService: RgpdLogService
  ) {
    super();
  }

  public fetchAllConsentByUser(userId: number): Observable<ConsentModel[]> {
    if (this.consentList.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/consent/${userId}`, {
        headers: this.headers
      }).pipe(
        map((data) => {
          data.forEach((consent: any) => {
            this.consentList.push({
              id: consent.id,
              value: consent.consented,
              purposeId: consent.purposeId,
              purpose: consent.purpose,
            })
          })

          this.newConsentList = JSON.parse(JSON.stringify(this.consentList));
          return this.newConsentList;
        }),
        catchError((error) => {
          return of(this.newConsentList);
        })
      );
    } else {
      return of(this.newConsentList);
    }
  }

  public fetchUpdateConsentChanged(userId: number): Observable<any> {
    const consentChanged = this.getChangedConsent();
    let updateConsent: UpdateConsentModel[] = [];

    consentChanged.forEach(consent => {
      updateConsent.push({
        consentId: consent.id,
        userId: userId,
        purposeId: consent.purposeId,
        consented: consent.value,
      });
    });

    if (updateConsent.length > 0) {
      return this.http.put<any>(`${this.baseUrl}/consent/update-many`, updateConsent, {
        headers: this.headers
      }).pipe(
        map((response) => {
          this.consentList = JSON.parse(JSON.stringify(this.newConsentList));
          this.rgpdLogService.resetRgpdLogList();
          return response;
        }),
        catchError((error) => {
          console.error('Error updating consent', error);
          return of({ message: 'Error updating consent' });
        })
      );
    } else {
      return of({ message: "Aucun consentement n'a été modifié" });
    }
  }

  public consentAccepted(id: number): void {
    const index = this.newConsentList.findIndex(consent => consent.id === id);
    this.newConsentList[index].value = true;
  }

  public consentRefused(id: number): void {
    const index = this.newConsentList.findIndex(consent => consent.id === id);
    this.newConsentList[index].value = false;
  }

  getChangedConsent(): ConsentModel[] {
    return this.newConsentList.filter(newConsent => {
      const originalConsent = this.consentList.find(consent => consent.id === newConsent.id);
      return originalConsent && originalConsent.value !== newConsent.value;
    });
  }

  public resetConsentList(): void {
    this.consentList = [];
    this.newConsentList = [];
  }

}
