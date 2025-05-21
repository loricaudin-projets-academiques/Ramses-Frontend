import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Observable } from 'rxjs';
import { Ticket, TicketStatus } from '../models/ticket';

@Injectable({
  providedIn: 'root',
})
export class TicketsService extends BaseapiService {
  constructor() {
    super();
    this.baseUrl = this.baseUrl + '/ticket';
  }

  getTickets(groupId?: string): Observable<Ticket[]> {
    if (groupId && groupId !== 'undefined') {
      console.log({ test: groupId });
      return this.http.get<Ticket[]>(`${this.baseUrl}/${groupId}`, {
        headers: this.headers,
      });
    } else {
      return this.http.get<Ticket[]>(`${this.baseUrl}`, {
        headers: this.headers,
      });
    }
  }

  changeTicketStatus(ticketId: number, status: TicketStatus): Observable<null> {
    return this.http.put<null>(
      `${this.baseUrl}?ticket_id=${ticketId}&status=${status}`,
      {
        headers: this.headers,
      }
    );
  }
}
