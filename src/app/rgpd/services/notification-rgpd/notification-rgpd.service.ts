import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NotificationRgpdModel } from '../../models/notification-rgpd.model';
import { map, catchError } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { TypeOperationModel } from '../../models/type-operation.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationRgpdService {

  private notificationList : NotificationRgpdModel[] = [];
  private urlBase : string = "http://localhost:3000";
  private urlNotification : string = "notification-rgpd";
  private urlGetNotificationsUser : string = "notification-user";
  private urlGetNotificationsAdmin : string = "notification-admin";
  private urlGetNbNotificationsNotViewUser : string = "notification-not-view-user";
  private urlGetNbNotificationsNotViewAdmin : string = "notification-not-view-admin";
  private urlSendNotificationUser : string = "send-notification-user";
  private urlSendNotificationAdmin : string = "send-notification-admin";

  messageDelete : TypeOperationModel[] = [
      {
        id : 1, 
        message : 'Vous êtes sur le point de demander la suppression des données de vos notes.',
        messageToSend : 'Demande de suppresion de données de notes'
      }, 
      {
        id : 2, 
        message : 'Vous êtes sur le point de demander la suppression des données sur votre emploie du temps.', 
        messageToSend : 'Demande de suppresion de l\'emploi du temps'
      }, 
      {
        id : 3, 
        message : 'Vous êtes sur le point de demander la suppression de vos données personnelles', 
        messageToSend : 'Demande de suppresion de données des données personnelles',
      }, 
      {
        id : 4, 
        message : 'Vous êtes sur le point de demander la suppression de vos données concernant les stages/alternances.', 
        messageToSend : 'Demande de suppresion de données concernant les stages/alternances'
      }, 
      {
        id : 5,
        message : 'Vous êtes sur le point de demander la suppression de votre compte.', 
        messageToSend : 'Demande de suppresion du compte',
      }
    ]; 

  constructor(private http: HttpClient) { }

  public getAllTypeMessageDeleting() : TypeOperationModel[] {
    return this.messageDelete;
  }

  public fetchAllNotificationsForUser(userId : number) : Observable<NotificationRgpdModel[]>{
    if (this.notificationList.length <= 0) {
      return this.http.get<any[]>(`${this.urlBase}/${this.urlNotification}/${this.urlGetNotificationsUser}/${userId}`).pipe(
        map((data) => {
            data.forEach((notification: any) => {
              this.notificationList.push({
                id: notification.id,
                userId: notification.userId,
                message: notification.message,
                state: notification.state,
                date: notification.date
              });
            });
          return this.notificationList;
        })
      )
    } else {
      return of(this.notificationList);
    }
  }

  public fetchAllNotificationsForAdmin(userId : number) : Observable<NotificationRgpdModel[]> {
    if(this.notificationList.length <= 0) {
      return this.http.get<any[]>(`${this.urlBase}/${this.urlNotification}/${this.urlGetNotificationsAdmin}/${userId}`).pipe(
        map((data) => {
          data.forEach((notification: any) => {
            this.notificationList.push({
              id: notification.id,
              userId: notification.userId,
              message: notification.message,
              state: notification.state,
              date: notification.date
            });
          });
          return this.notificationList;
        })
      )
    } else {
      return of(this.notificationList);
    }
  }

  public fetchNbNotificationsNotViewByUser(userId : number) : Observable<number> {
    return this.http.get<any>(`${this.urlBase}/${this.urlNotification}/${this.urlGetNbNotificationsNotViewUser}/${userId}`).pipe( 
      map((data) => data.nbNotif || 0),
      catchError(() => of(0))
    );
  }

  public fetchNbNotificationsNotViewByAdmin(userId : number) : Observable<number> {
    return this.http.get<any>(`${this.urlBase}/${this.urlNotification}/${this.urlGetNbNotificationsNotViewAdmin}/${userId}`).pipe(
      map((data) => data.nbNotif || 0),
      catchError(() => of(0))
    );
  }

  public fetchSendNotificationByUser(userId : number, message : string, typeData : number) : Observable<NotificationRgpdModel> {
    const encodedMessage = encodeURIComponent(message);
    const url = `${this.urlBase}/${this.urlNotification}/${this.urlSendNotificationUser}/${userId}/${encodedMessage}/${typeData}`;
    return this.http.post<any>(url, {}).pipe(
      map((data) => {
        const notification : NotificationRgpdModel = {
          id: data.id,
          userId: data.userId,
          message: data.message,
          state: data.state,
          date: data.date
        }
        return notification;
      })
    )
  }

  public fetchSendNotificationByAdmin(userId : number, message : string, typeData : number) : Observable<NotificationRgpdModel> {
    const encodedMessage = encodeURIComponent(message);
    const url = `${this.urlBase}/${this.urlNotification}/${this.urlSendNotificationAdmin}/${userId}/${encodedMessage}/${typeData}`;
    return this.http.post<any>(url, {}).pipe(
      map((data) => {
        const notification : NotificationRgpdModel = {
          id: data.id,
          userId: data.userId,
          message: data.message,
          state: data.state,
          date: data.date
        }
        return notification;
      })
    )
  }

  public resetNotification() : void {
    this.notificationList = [];
  }

}
