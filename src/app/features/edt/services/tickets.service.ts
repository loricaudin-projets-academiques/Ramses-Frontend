import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket';

@Injectable({
  providedIn: 'root',
})
export class TicketsService extends BaseapiService {
  constructor() {
    super();
    this.baseUrl = this.baseUrl + '/ticket';
  }

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.baseUrl}`, {
      headers: this.headers,
    });
  }
}
