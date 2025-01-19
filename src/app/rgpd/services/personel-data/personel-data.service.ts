import { Injectable } from '@angular/core';
import { PersonalDataRgpdModel } from '../../models/personel-data-rgpd.model';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of, pipe } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonelDataService {

  private baseUrl = 'http://localhost:3000';
  private idUser: number = 1;
  private personalData!: PersonalDataRgpdModel;
  private newPersonalData !: PersonalDataRgpdModel; 

  constructor(private http: HttpClient) { }

  public fetchUserById(): Observable<PersonalDataRgpdModel> {
    if (this.personalData == undefined) {
      return this.http.get<any>(`${this.baseUrl}/user/${this.idUser}`).pipe(
        map((data: any) => {
          this.personalData = {
            userId: data.id || 404,
            casId: data.casId || 'unknown',
            firstName: data.firstName || 'unknown',
            lastName: data.lastName || 'unknown',
            dateBorn: data.dateBorn || 'unknown',
            email: data.email || 'unknown',
            role: data.role || 'unknown',
          }
          this.newPersonalData = {
            userId: data.id || 404, 
            firstName: data.firstName || 'unknown',
            lastName: data.lastName || 'unknown',
            dateBorn: data.dateBorn || 'unknown',
            email: data.email || 'unknown'
          }
          return this.newPersonalData;
        }),
        catchError((error) => {
          this.personalData = {
            userId: 404,
            casId: "unFound",
            firstName: 'nameLess',
            lastName: 'nameLess',
            dateBorn: new Date(),
            email: 'nameLess',
            role: 'unFound',
          }
          this.newPersonalData = {
            userId: 404, 
            firstName: 'nameLess',
            lastName: 'nameLess',
            dateBorn: new Date(),
            email: 'nameLess',
          }
          return of(this.newPersonalData);
        })
      );
    } else {
      return of(this.newPersonalData);
    }
  }

  public fetchUpdateDataPerso() : Observable<any> {
    const dataPersoChanged : PersonalDataRgpdModel = this.getChangedDataPerso(); 
    if(dataPersoChanged.firstName || dataPersoChanged.lastName || dataPersoChanged.email || dataPersoChanged.dateBorn) {
      return this.http.put<any>(`${this.baseUrl}/old-personal-data/save-old-data`, dataPersoChanged).pipe(
        map((response) => {
          return response; 
        }), 
        catchError((error) => {
          return of({message : 'failed'}); 
        })
        ); 
    } else {
      return of({message : "Aucun changement n'a été effectué"}); 
    }
  }

  public getChangedDataPerso() : PersonalDataRgpdModel {
    const dataPersoChanged : PersonalDataRgpdModel = {
      userId : this.idUser 
    }
    if(this.personalData.firstName != this.newPersonalData.firstName) {
      dataPersoChanged.firstName = this.newPersonalData.firstName; 
    }
    if(this.personalData.lastName != this.newPersonalData.lastName) {
      dataPersoChanged.lastName = this.newPersonalData.lastName;; 
    }
    if(this.personalData.email != this.newPersonalData.email) {
      dataPersoChanged.email = this.newPersonalData.email;; 
    }
    if(this.personalData.dateBorn != this.newPersonalData.dateBorn) {
      dataPersoChanged.dateBorn = this.newPersonalData.dateBorn;; 
    }
    console.log(dataPersoChanged); 
    return dataPersoChanged; 
  }

  public changeFirstName(newFirstName : String) : void {
      this.newPersonalData.firstName = newFirstName; 
  }

  public changeLastName(newLastName : String) : void {
      this.newPersonalData.lastName = newLastName; 
  }

  public changeEmail(email : String) : void {
      this.newPersonalData.email = email; 
  }

  public changeDateBorn(dateBorn : Date) : void {
    this.newPersonalData.dateBorn = dateBorn; 
  }

}
