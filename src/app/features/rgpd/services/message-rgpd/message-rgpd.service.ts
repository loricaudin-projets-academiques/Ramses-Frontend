import { Injectable } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { Observable, of, map, catchError } from 'rxjs';
import {BaseapiService} from "../../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class MessageRgpdService extends BaseapiService {

  private messages: MessageRgpdModel[] = [];
  private urlMessage: String = 'message-rgpd';
  private getAllMessage: String = 'message-normale-user';
  private urlSendMessageByNormalUser: String = 'send-message-by-user';
  private urlSendMessageByAdmin: String = 'send-message-by-admin';

  private urlNotifMessageForUser: String = 'notif-message-for-user';
  private urlNotifViewResetUser: String = 'notif-view-reset-for-user';

  private urlNotifMessageAdmin: String = 'notif-message-for-admin';
  private urlNotiViewResetAdmin: String = 'notif-view-reset-for-admin';

  constructor() {
    super();
  }

  public fetchAllMessagesForNormalUser(userId: number): Observable<MessageRgpdModel[]> {
    if (this.messages.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.getAllMessage}/${userId}`, {
        headers: this.headers
      }).pipe(
        map((data: any) => {
          if (data.state) {
            let nbOrder: number = 1;
            data.value.forEach((message: any) => {
              this.messages.push({
                id: message.id,
                order: nbOrder,
                message: message.message,
                sender: message.senderId,
                receiver: message.receiverId,
                createdAt: message.createdAt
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

  public fetchSendMessageByNormalUser(userId: number, message: string): Observable<any> {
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


  public fetchSendMessageByAdmin(admin: number, userId: number, message: string): Observable<any> {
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
      createdAt: message.createdAt
    });
  }

  public fetchNbNotifMessageNotViewByUser(userId: number): Observable<number> {
    return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.urlNotifMessageForUser}/${userId}`, {
      headers: this.headers
    }).pipe(
      map((data: any) => data.notif),
      catchError(() => of(0))
    );
  }

  public fetchNbNotifMessageNotViewByAdmin(userId: number): Observable<number> {
    return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.urlNotifMessageAdmin}/${userId}`, {
      headers: this.headers
    }).pipe(
      map((data: any) => data.notif),
      catchError(() => of(0))
    );
  }

  public fetchNotifViewResetForUser(userId: number): Observable<any> {
    const url = `${this.baseUrl}/${this.urlMessage}/${this.urlNotifViewResetUser}/${userId}`;
    return this.http.post<any>(url, {}, {
      headers: this.headers
    }).pipe(
      map((data) => {
        return data;
      })
    )
  }

  public fetchNotifViewResetAdmin(userId: number): Observable<any> {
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

