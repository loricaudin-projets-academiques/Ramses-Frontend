import { Component, OnInit } from '@angular/core';
import { Ticket } from '../../models/ticket';
import { TicketEdtComponent } from '../ticket-edt/ticket-edt.component';
import { TicketsService } from '../../services/tickets.service';

@Component({
  selector: 'app-tickets-page',
  standalone: true,
  imports: [TicketEdtComponent],
  templateUrl: './tickets-page.component.html',
  styleUrl: './tickets-page.component.css',
})
export class TicketsPageComponent implements OnInit {
  tickets: Ticket[] = [];

  constructor(private readonly ticketsService: TicketsService) {}

  ngOnInit() {
    this.getTickets();
  }

  getTickets() {
    this.ticketsService.getTickets().subscribe((tickets) => {
      this.tickets = tickets;
    });
    return this.tickets;
  }
}
