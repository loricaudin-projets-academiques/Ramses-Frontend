import { Injectable } from '@angular/core';
import { Observable, map, catchError, of } from 'rxjs';
import { ConsentModel } from '../../models/consent.model';
import { UpdateConsentModel } from '../../models/update-consent.model';
import { RgpdLogService } from '../rgpd-log/rgpd-log.service';
import { BaseapiService } from "../../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class ConsentService extends BaseapiService {

  private consentList: ConsentModel[] = []
  private newConsentList: ConsentModel[] = [];
  private urlConsent: String = 'consent';
  private urlUpdateManyConsent: String = 'update-many';
  private urlGetOneConsent: String = 'get-consent-by-purpose';
  private urlUpdateOneConsent: String = 'update-one-consent';

  constructor(
    private rgpdLogService: RgpdLogService
  ) {
    super();
  }

  public fetchAllConsentByUser(userId: string): Observable<ConsentModel[]> {
    if (this.consentList.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/${this.urlConsent}/${userId}`, {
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

  public fetchUpdateConsentChanged(userId: string): Observable<any> {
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
      return this.http.put<any>(`${this.baseUrl}/${this.urlConsent}/${this.urlUpdateManyConsent}`, updateConsent, {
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

  public getConsentGlobalRgpdRule(userId: string): Observable<ConsentModel> {
    return this.fetchGetOneConsent(userId, 1);
  }

  public getConsentGlobalWarning(userId: string): Observable<ConsentModel> {
    return this.fetchGetOneConsent(userId, 2);
  }

  public fetchGetOneConsent(userId: string, typeData: number): Observable<ConsentModel> {
    return this.http.get<any>(`${this.baseUrl}/${this.urlConsent}/${this.urlGetOneConsent}/${userId}/${typeData}`).pipe(
      map((data) => {
        const consent: ConsentModel = {
          id: data.id,
          value: data.consented,
          purposeId: data.purposeId,
          purpose: data.purpose,
        }
        return consent;
      }),
      catchError((error) => {
        const consent: ConsentModel = {
          id: -1,
          value: false,
          purposeId: -1,
          purpose: 'ERROR',
        }
        return of(consent);
      })
    )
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

  updateConsent(userId: string, purposeId: number, consented: boolean): Observable<any> {
    let value: number;
    if (consented) {
      value = 0;
    } else {
      value = 1;
    }
    const url = `${this.baseUrl}/${this.urlConsent}/${this.urlUpdateOneConsent}/${userId}/${purposeId}/${value}`;
    return this.http.post(url, {});
  }

}
