import { Injectable } from '@angular/core';
import { PersonalDataRgpdModel } from '../../models/personel-data-rgpd.model';
import { Observable, map, catchError, of, BehaviorSubject } from 'rxjs';
import {BaseapiService} from "../../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class PersonelDataService extends BaseapiService {

  private personalDataSubject: BehaviorSubject<PersonalDataRgpdModel> = new BehaviorSubject<PersonalDataRgpdModel>({
    userId: ""
  });
  private personalData$: Observable<PersonalDataRgpdModel> = this.personalDataSubject.asObservable();

  private newPersonalData !: PersonalDataRgpdModel;

  constructor() {
    super();
  }


  public fetchUserById(userId: string): Observable<PersonalDataRgpdModel> {
    if (this.personalDataSubject.value.firstName == undefined) {
      return this.http.get<any>(`${this.baseUrl}/user/${userId}/show`, {
        headers: this.headers
      }).pipe(
        map((data: any) => {
          this.personalDataSubject.next({
            userId: data.id || 404,
            casId: data.casId || 'unknown',
            firstName: data.firstName || 'unknown',
            lastName: data.lastName || 'unknown',
            dateBorn: data.dateBorn || 'unknown',
            email: data.email || 'unknown',
            role: data.role || 'unknown',
          })
          this.newPersonalData = JSON.parse(JSON.stringify(this.personalDataSubject.value))
          return this.newPersonalData;
        }),
        catchError((error) => {
          this.personalDataSubject.next({
            userId: "",
            casId: "unFound",
            firstName: 'nameLess',
            lastName: 'nameLess',
            dateBorn: new Date(),
            email: 'nameLess',
            role: 'unFound',
          });
          this.newPersonalData = JSON.parse(JSON.stringify(this.personalDataSubject.value))
          return of(this.newPersonalData);
        })
      );
    } else {
      return of(this.newPersonalData);
    }
  }

  public fetchUpdateDataPerso(userId: string): Observable<any> {
    const dataPersoChanged: PersonalDataRgpdModel = this.getChangedDataPerso(userId);
    if (dataPersoChanged.firstName || dataPersoChanged.lastName || dataPersoChanged.email || dataPersoChanged.dateBorn) {
      return this.http.put<any>(`${this.baseUrl}/old-personal-data/save-old-data`, dataPersoChanged, {
        headers: this.headers
      }).pipe(
        map((response) => {
          return response;
        }),
        catchError((error) => {
          return of({ message: 'failed' });
        })
      );
    } else {
      return of({ message: "Aucun changement n'a été effectué" });
    }
  }

  public fetchCancelOperationByLogRgpd(idLog: number): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/old-personal-data/cancel-operation`, { logId: idLog }, {
      headers: this.headers
    }).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        return of({ message: 'failed' });
      })
    );
  }

  public getChangedDataPerso(userId: string): PersonalDataRgpdModel {
    const dataPersoChanged: PersonalDataRgpdModel = {
      userId: userId
    }

    if (this.personalDataSubject.value.firstName != this.newPersonalData.firstName) {
      dataPersoChanged.firstName = this.newPersonalData.firstName;
    }
    if (this.personalDataSubject.value.lastName != this.newPersonalData.lastName) {
      dataPersoChanged.lastName = this.newPersonalData.lastName;;
    }
    if (this.personalDataSubject.value.email != this.newPersonalData.email) {
      dataPersoChanged.email = this.newPersonalData.email;;
    }
    if (this.personalDataSubject.value.dateBorn != this.newPersonalData.dateBorn) {
      dataPersoChanged.dateBorn = this.newPersonalData.dateBorn;;
    }

    return dataPersoChanged;
  }

  public changeFirstName(newFirstName: string): void {
    this.newPersonalData.firstName = newFirstName;
  }

  public changeLastName(newLastName: string): void {
    this.newPersonalData.lastName = newLastName;
  }

  public changeEmail(email: string): void {
    this.newPersonalData.email = email;
  }

  public changeDateBorn(dateBorn: Date): void {
    this.newPersonalData.dateBorn = dateBorn;
  }

  public getPersonalData(): Observable<PersonalDataRgpdModel> {
    return this.personalData$;
  }

  public resetPersonalData(): void {
    this.personalDataSubject.next({
      userId: ""
    })
  }
}
