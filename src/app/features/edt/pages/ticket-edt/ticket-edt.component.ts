import { Component, Input } from '@angular/core';
import { Ticket, TicketType } from '../../models/ticket';
import { LessonInfosComponent } from '../lesson-infos/lesson-infos.component';

@Component({
  selector: 'app-ticket-edt',
  standalone: true,
  imports: [LessonInfosComponent],
  templateUrl: './ticket-edt.component.html',
  styleUrl: './ticket-edt.component.css',
})
export class TicketEdtComponent {
  @Input({ required: true }) ticket: Ticket | undefined;
  public tickettype = TicketType;
  public showDetails = false;

  toggleShowDetails() {
    this.showDetails = !this.showDetails;
  }
}
