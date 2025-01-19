import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { RgpdLogModel } from '../../models/rgpd-log.model';

@Injectable({
  providedIn: 'root'
})
export class RgpdLogService {

  private baseUrl = 'http://localhost:3000';
  private idUser: number = 1;
  private rgpdLogList: RgpdLogModel[] = [];

  constructor(private http: HttpClient) { }

  public fetchAllRgpdLogByUser(): Observable<RgpdLogModel[]> {
    if (this.rgpdLogList.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/rgpd-log/${this.idUser}`).pipe(
        map((data: any) => {
          data.forEach((log: any) => {
            this.rgpdLogList.push({
              id: log.id,
              title: log.action,
              type: log.typeAction,
              description: log.details,
              date: log.createdAt
            });
          });
          return this.rgpdLogList;
        }),
        catchError((error) => {
          return of(this.rgpdLogList);
        })
      );
    } else {
      return of(this.rgpdLogList);
    }
  }

  public fetchRgpdLogToCancelOperationn(): Observable<RgpdLogModel[]> {
    const rgpdLogCancelOperation: RgpdLogModel[] = [];
    return this.http.get<any[]>(`${this.baseUrl}/rgpd-log/to-cancel-operation/${this.idUser}`).pipe(
      map((data: any) => {
        data.forEach((log: any) => {
          rgpdLogCancelOperation.push({
            id: log.id,
            title: log.action,
            type: log.typeAction,
            description: log.details,
            date: log.createdAt
          });
        });
        return rgpdLogCancelOperation;
      }),
      catchError((error) => {
        return of(rgpdLogCancelOperation);
      })
    );
  }

  public resetRgpdLogList(): void {
    this.rgpdLogList = [];
  }
}