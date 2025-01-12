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
  private personalData: PersonalDataRgpdModel | undefined = undefined;

  constructor(private http: HttpClient) { }

  public fetchUserById(): Observable<PersonalDataRgpdModel> {
    if (this.personalData == undefined) {
      return this.http.get<any>(`${this.baseUrl}/user/${this.idUser}`).pipe(
        map((data: any) => {
          this.personalData = {
            id: data.id || 404,
            casId: data.casId || 'unknown',
            firsName: data.firstName || 'unknown',
            lastName: data.lastName || 'unknown',
            dateBorn: data.dateBorn || 'unknown',
            email: data.email || 'unknown',
            role: data.role || 'unknown',
          }
          return this.personalData;
        }),
        catchError((error) => {
          this.personalData = {
            id: 404,
            casId: "unFound",
            firsName: 'nameLess',
            lastName: 'nameLess',
            dateBorn: new Date(),
            email: 'nameLess',
            role: 'unFound',
          }
          return of(this.personalData);
        })
      );
    } else {
      return of(this.personalData);
    }
  }

}
