import { Injectable } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { Observable, of, map, catchError } from 'rxjs';
import {BaseapiService} from "../../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class MessageRgpdService extends BaseapiService {

  private messages: MessageRgpdModel[] = [];
  private urlMessage = 'message-rgpd';
  private getAllMessage = 'message-normale-user';
  private urlSendMessageByNormalUser = 'send-message-by-user';
  private urlSendMessageByAdmin = 'send-message-by-admin';

  private urlNotifMessageForUser = 'notif-message-for-user';
  private urlNotifViewResetUser = 'notif-view-reset-for-user';

  private urlNotifMessageAdmin = 'notif-message-for-admin';
  private urlNotiViewResetAdmin = 'notif-view-reset-for-admin';

  constructor() {
    super();
  }

  public fetchAllMessagesForNormalUser(userId: string): Observable<MessageRgpdModel[]> {
    if (this.messages.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.getAllMessage}/${userId}`, {
        headers: this.headers
      }).pipe(
        map((data: any) => {
          if (data.state) {
            let nbOrder = 1;
            data.value.forEach((message: any) => {
              this.messages.push({
                id: message.id,
                order: nbOrder,
                message: message.message,
                sender: message.senderId,
                receiver: message.receiverId,
                createdAt: message.createdAt,
                sendByWho: message.sendByWho
              });
              nbOrder++;
            });
          }
          return this.messages;
        })
      )
    } else {
      return of(this.messages);
    }
  }

  public fetchSendMessageByNormalUser(userId: string, message: string): Observable<any> {
    const encodedMessage = encodeURIComponent(message);
    const url = `${this.baseUrl}/${this.urlMessage}/${this.urlSendMessageByNormalUser}/${userId}/${encodedMessage}`;

    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data;
      })
    );
  }


  public fetchSendMessageByAdmin(admin: string, userId: string, message: string): Observable<any> {
    const encodedMessage = encodeURIComponent(message);
    const url = `${this.baseUrl}/${this.urlMessage}/${this.urlSendMessageByAdmin}/${admin}/${userId}/${encodedMessage}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data;
      })
    )
  }

  public resetMessageList(): void {
    this.messages = [];
  }

  public addMessage(message: any): void {
    const order = this.messages.length + 1;
    this.messages.push({
      id: message.id,
      order: order,
      message: message.message,
      sender: message.senderId,
      receiver: message.receiverId,
      createdAt: message.createdAt,
      sendByWho: message.sendByWho
    });
  }

  public fetchNbNotifMessageNotViewByUser(userId: string): Observable<number> {
    return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.urlNotifMessageForUser}/${userId}`, {
      headers: this.headers
    }).pipe(
      map((data: any) => data.notif),
      catchError(() => of(0))
    );
  }

  public fetchNbNotifMessageNotViewByAdmin(userId: string): Observable<number> {
    return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.urlNotifMessageAdmin}/${userId}`, {
      headers: this.headers
    }).pipe(
      map((data: any) => data.notif),
      catchError(() => of(0))
    );
  }

  public fetchNotifViewResetForUser(userId: string): Observable<any> {
    const url = `${this.baseUrl}/${this.urlMessage}/${this.urlNotifViewResetUser}/${userId}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data;
      })
    )
  }

  public fetchNotifViewResetAdmin(userId: string): Observable<any> {
    const url = `${this.baseUrl}/${this.urlMessage}/${this.urlNotiViewResetAdmin}/${userId}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data;
      })
    )
  }

}

