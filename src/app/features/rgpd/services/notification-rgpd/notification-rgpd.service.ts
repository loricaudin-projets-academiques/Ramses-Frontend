import { Injectable } from '@angular/core';
import { NotificationRgpdModel } from '../../models/notification-rgpd.model';
import { map, catchError } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { TypeOperationModel } from '../../models/type-operation.model';
import { BaseapiService } from "../../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class NotificationRgpdService extends BaseapiService {

  private notificationList: NotificationRgpdModel[] = [];
  private urlNotification: string = "notification-rgpd";
  private urlGetNotificationsUser: string = "notification-user";
  private urlGetNotificationsAdmin: string = "notification-admin";
  private urlGetNbNotificationsNotViewUser: string = "notification-not-view-user";
  private urlGetNbNotificationsNotViewAdmin: string = "notification-not-view-admin";
  private urlSendNotificationUser: string = "send-notification-user";
  private urlSendNotificationAdmin: string = "send-notification-admin";
  private urlResetNotifNotViewUser: string = "reset-notification-user";
  private urlResetNotifNotViewAdmin: string = "reset-notification-admin";

  messageDelete: TypeOperationModel[] = [
    {
      id: 1,
      message: 'Vous êtes sur le point de demander la suppression des données de vos notes.',
    },
    {
      id: 2,
      message: 'Vous êtes sur le point de demander la suppression des données sur votre emploie du temps.',
    },
    {
      id: 3,
      message: 'Vous êtes sur le point de demander la suppression de vos données personnelles',
    },
    {
      id: 4,
      message: 'Vous êtes sur le point de demander la suppression de vos données concernant les stages/alternances.',
    },
    {
      id: 5,
      message: 'Vous êtes sur le point de demander la suppression de votre compte.',
    }
  ];

  constructor() {
    super();
  }

  public getAllTypeMessageDeleting(): TypeOperationModel[] {
    return this.messageDelete;
  }

  public fetchAllNotificationsForUser(userId: string): Observable<NotificationRgpdModel[]> {
    if (this.notificationList.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/${this.urlNotification}/${this.urlGetNotificationsUser}/${userId}`, {
        headers: this.headers
      }).pipe(
        map((data) => {
          console.log(data);
          data.forEach((notification: any) => {
            this.notificationList.push({
              id: notification.id,
              userId: notification.userId,
              message: notification.message,
              state: notification.stateNotif,
              date: notification.createdAt,
              purpose: notification.purpose
            });
          });
          return this.notificationList;
        })
      )
    } else {
      return of(this.notificationList);
    }
  }

  public fetchAllNotificationsForAdmin(userId: string): Observable<NotificationRgpdModel[]> {
    if (this.notificationList.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/${this.urlNotification}/${this.urlGetNotificationsAdmin}/${userId}`, {
        headers: this.headers
      }).pipe(
        map((data) => {
          data.forEach((notification: any) => {
            this.notificationList.push({
              id: notification.id,
              userId: notification.userId,
              message: notification.message,
              state: notification.stateNotif,
              date: notification.createdAt,
              purpose: notification.purpose
            });
          });
          return this.notificationList;
        })
      )
    } else {
      return of(this.notificationList);
    }
  }

  public fetchNbNotificationsNotViewByUser(userId: string): Observable<number> {
    return this.http.get<any>(`${this.baseUrl}/${this.urlNotification}/${this.urlGetNbNotificationsNotViewUser}/${userId}`, {
      headers: this.headers
    }).pipe(
      map((data) => data.nbNotif || 0),
      catchError(() => of(0))
    );
  }

  public fetchNbNotificationsNotViewByAdmin(userId: string): Observable<number> {
    return this.http.get<any>(`${this.baseUrl}/${this.urlNotification}/${this.urlGetNbNotificationsNotViewAdmin}/${userId}`, {
      headers: this.headers
    }).pipe(
      map((data) => data.nbNotif || 0),
      catchError(() => of(0))
    );
  }

  public fetchSendNotificationByUser(userId: string, typeData: number): Observable<NotificationRgpdModel | null> {
    const url = `${this.baseUrl}/${this.urlNotification}/${this.urlSendNotificationUser}/${userId}/${typeData}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        const notification: NotificationRgpdModel = {
          id: data.id,
          userId: data.userId,
          message: data.message,
          state: data.stateNotif,
          date: data.createdAt,
          purpose: data.purpose
        }
        return notification;
      }),
      catchError(() => of(null))
    )
  }

  public fetchSendNotificationByAdmin(userId: string, idNotif: number, state: number): Observable<NotificationRgpdModel | null> {
    const url = `${this.baseUrl}/${this.urlNotification}/${this.urlSendNotificationAdmin}/${userId}/${idNotif}/${state}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        const notification: NotificationRgpdModel = {
          id: data.id,
          userId: data.userId,
          message: data.message,
          state: data.stateNotif,
          date: data.createdAt,
          purpose: data.purpose
        }
        return notification;
      }),
      catchError(() => of(null))
    )
  }

  public resetNotification(): void {
    this.notificationList = [];
  }

  public fetchResetAllNotifNotViewByUser(userId: string): Observable<any> {
    const url = `${this.baseUrl}/${this.urlNotification}/${this.urlResetNotifNotViewUser}/${userId}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data
      }),
    )
  }

  public fetchResetAllNotifNotViewByAdmin(userId: string): Observable<any> {
    const url = `${this.baseUrl}/${this.urlNotification}/${this.urlResetNotifNotViewAdmin}/${userId}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data
      })
    )
  }

  public modifyNotification(notif: NotificationRgpdModel): void {
    const index = this.notificationList.findIndex((not) => not.id === notif.id);
    this.notificationList[index] = notif;
  }

}
