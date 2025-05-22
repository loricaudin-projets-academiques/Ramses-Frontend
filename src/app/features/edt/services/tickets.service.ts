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

  getTickets(groupId?: string, teacherId?: string): Observable<Ticket[]> {
    const params: any = {};
    if (groupId && groupId !== 'undefined') params.groupId = groupId;
    if (teacherId && teacherId !== 'undefined') params.teacherId = teacherId;

    return this.http.get<Ticket[]>(`${this.baseUrl}`, {
      headers: this.headers,
      params,
    });
  }

  changeTicketStatus(ticketId: number, status: TicketStatus): Observable<null> {
    return this.http.put<null>(
      `${this.baseUrl}?ticket_id=${ticketId}&status=${status}`,
      {
        headers: this.headers,
      }
    );
  }

  postTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.baseUrl}`,ticket,{
      headers: this.headers,
    });
  }
}
