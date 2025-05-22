import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ticket, TicketStatus, TicketType } from '../../models/ticket';
import { LessonInfosComponent } from '../lesson-infos/lesson-infos.component';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { TicketsService } from '../../services/tickets.service';

@Component({
  selector: 'app-ticket-edt',
  standalone: true,
  imports: [LessonInfosComponent, TitleCasePipe, DatePipe],
  templateUrl: './ticket-edt.component.html',
  styleUrl: './ticket-edt.component.css',
})
export class TicketEdtComponent {
  @Input({ required: true }) ticket: Ticket | undefined;
  @Input() treated = false;
  @Output() changeTicketStatus = new EventEmitter<{
    ticketId: number;
    status: TicketStatus;
  }>();

  public tickettype = TicketType;
  public ticketstatus = TicketStatus;
  public showDetails = false;

  constructor(private readonly ticketsService: TicketsService) {}

  toggleShowDetails() {
    this.showDetails = !this.showDetails;
  }

  validate() {
    this.ticketsService
      .changeTicketStatus(this.ticket!.id!, TicketStatus.validated)
      .subscribe();
    this.changeTicketStatus.emit({
      ticketId: this.ticket!.id!,
      status: TicketStatus.validated,
    });
  }

  refuse() {
    this.ticketsService
      .changeTicketStatus(this.ticket!.id!, TicketStatus.refused)
      .subscribe();
    this.changeTicketStatus.emit({
      ticketId: this.ticket!.id!,
      status: TicketStatus.refused,
    });
  }
}
