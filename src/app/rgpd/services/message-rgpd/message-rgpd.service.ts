import { Injectable } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { Observable, of, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MessageRgpdService {

  private messages: MessageRgpdModel[] = [];
  private baseUrl = 'http://localhost:3000';
  private urlMessage: String = 'message-rgpd';
  private getAllMessage: String = 'message-normale-user';
  private urlSendMessageBbyNormalUser: String = 'send-message';

  constructor(private http: HttpClient) { }

  public fetchAllMessagesForNormalUser(userId: number): Observable<MessageRgpdModel[]> {
    if (this.messages.length <= 0) {
      return this.http.get<any[]>(`${this.baseUrl}/${this.urlMessage}/${this.getAllMessage}/${userId}`).pipe(
        map((data: any) => {
          console.log(data)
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

  public fetchSendMessageFromNormalUser(userId: number, message: string): Observable<any> {
    const encodedMessage = encodeURIComponent(message);
    const url = `${this.baseUrl}/${this.urlMessage}/${this.urlSendMessageBbyNormalUser}/${userId}/${encodedMessage}`;

    return this.http.post<any>(url, {}).pipe(
      map((data) => {
        return data;
      })
    );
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
}

