import { Component, OnInit } from '@angular/core';
import { Ticket, TicketStatus, TicketType } from '../../models/ticket';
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
  treatedTickets: Ticket[] = [];
  treatedTicketsToShow = 'all';
  pendingTicketsToShow = 'all';
  sortPendingTickets = 'new';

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
      this.treatedTickets = tickets.filter(
        (ticket) => ticket.status !== TicketStatus.pending
      );
    });
  }

  getFilteredPendingTickets() {
    const filteredTickets = this.pendingTickets.filter((ticket) => {
      switch (this.pendingTicketsToShow) {
        case 'change':
          return ticket.type === TicketType.CHANGE;
        case 'move':
          return ticket.type === TicketType.MOVE;
        case 'delete':
          return ticket.type === TicketType.DELETE;
        default:
          return true;
      }
    });
    if (this.sortPendingTickets === 'new') {
      return filteredTickets.sort(
        (a, b) =>
          new Date(b.updated_date as Date).getTime() -
          new Date(a.updated_date as Date).getTime()
      );
    } else {
      return filteredTickets.sort(
        (a, b) =>
          new Date(a.updated_date as Date).getTime() -
          new Date(b.updated_date as Date).getTime()
      );
    }
  }

  getFilteredTreatedTickets() {
    return this.treatedTickets.filter((ticket) => {
      switch (this.treatedTicketsToShow) {
        case 'validated':
          return ticket.status === TicketStatus.validated;
        case 'refused':
          return ticket.status === TicketStatus.refused;
        default:
          return true;
      }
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
    this.pendingTickets = this.pendingTickets.filter(
      (ticket) => ticket.id !== +ticketId
    );
  }
}
