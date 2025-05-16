import { Component, OnInit } from '@angular/core';
import { Ticket, TicketStatus } from '../../models/ticket';
import { TicketEdtComponent } from '../ticket-edt/ticket-edt.component';
import { TicketsService } from '../../services/tickets.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tickets-page',
  standalone: true,
  imports: [TicketEdtComponent, FormsModule],
  templateUrl: './tickets-page.component.html',
  styleUrl: './tickets-page.component.css',
})
export class TicketsPageComponent implements OnInit {
  pendingTickets: Ticket[] = [];
  validatedTickets: Ticket[] = [];
  refusedTickets: Ticket[] = [];
  treatedTickets: Ticket[] = [];
  treatedTicketsToShow = 'all';

  constructor(private readonly ticketsService: TicketsService) {}

  ngOnInit() {
    this.getTickets();
  }

  getTickets() {
    this.ticketsService.getTickets().subscribe((tickets) => {
      tickets.sort(
        (a, b) =>
          new Date(b.updated_date as Date).getTime() -
          new Date(a.updated_date as Date).getTime()
      );
      this.pendingTickets = tickets.filter(
        (ticket) => ticket.status === TicketStatus.pending
      );
      this.validatedTickets = tickets.filter(
        (ticket) => ticket.status === TicketStatus.validated
      );
      this.refusedTickets = tickets.filter(
        (ticket) => ticket.status === TicketStatus.refused
      );
      this.treatedTickets = tickets.filter(
        (ticket) => ticket.status !== TicketStatus.pending
      );
    });
  }

  changeTicketStatus({
    ticketId,
    status,
  }: {
    ticketId: number;
    status: TicketStatus;
  }) {
    console.log(ticketId);
    console.log(status);
    console.log(this.pendingTickets);
    const targettedTicketIndex = this.pendingTickets.findIndex((ticket) => {
      console.log(ticket.id === +ticketId);
      return ticket.id === +ticketId;
    });
    if (targettedTicketIndex < 0) {
      return;
    }
    this.treatedTickets = [
      this.pendingTickets[targettedTicketIndex],
      ...this.treatedTickets,
    ];
    if (status === TicketStatus.validated) {
      console.log('okay');
      this.validatedTickets = [
        this.pendingTickets[targettedTicketIndex],
        ...this.validatedTickets,
      ];
    } else {
      this.refusedTickets = [
        this.pendingTickets[targettedTicketIndex],
        ...this.refusedTickets,
      ];
    }
    this.pendingTickets = this.pendingTickets.filter(
      (ticket) => ticket.id !== +ticketId
    );
  }
}
