import { Component, computed, OnInit } from '@angular/core';
import { Ticket, TicketStatus, TicketType } from '../../models/ticket';
import { TicketEdtComponent } from '../ticket-edt/ticket-edt.component';
import { TicketsService } from '../../services/tickets.service';
import { FormsModule } from '@angular/forms';
import { GroupAdminService } from 'app/admin/groups/services/group-admin.service';
import { Group } from 'app/features/groups/models/group';
import { UserService } from 'app/features/users/services/user.service';
import { User } from 'app/features/users/models/user';

@Component({
  selector: 'app-tickets-page',
  standalone: true,
  imports: [TicketEdtComponent, FormsModule],
  templateUrl: './tickets-page.component.html',
  styleUrl: './tickets-page.component.css',
})
export class TicketsPageComponent implements OnInit {
  groups: Group[] = [];
  teachers: User[] = [];
  pendingTickets: Ticket[] = [];
  treatedTickets: Ticket[] = [];
  treatedTicketsToShow = 'all';
  pendingTicketsToShow = 'all';
  sortPendingTickets = 'new';
  targettedGroupId: string | undefined = undefined;
  targettedTeacherId: string | undefined = undefined;

  constructor(
    private readonly ticketsService: TicketsService,
    private readonly groupService: GroupAdminService,
    public readonly userService: UserService
  ) {}

  public isAdmin = computed(() => {
    if (!this.userService.getCurrentUser()) {
      return false;
    }
    return this.userService.currentUser$.subscribe((user) =>
      user?.role.find((role) => role.name == 'ADMIN') ? true : false
    );
  });

  ngOnInit() {
    this.getGroups();
    this.getTeachers();
    this.getTickets();
  }

  getGroups() {
    this.groupService
      .getAllGroups()
      .subscribe((groups) => (this.groups = groups));
  }

  getTeachers() {
    this.userService
      .getUsersByRole('Professeur')
      .subscribe((teachers: User[]) => {
        this.teachers = teachers.sort((a, b) =>
          a.lastName.localeCompare(b.lastName)
        );
      });
  }

  getTickets() {
    this.ticketsService
      .getTickets(this.targettedGroupId, this.targettedTeacherId)
      .subscribe((tickets) => {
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
          new Date(b.created_date as Date).getTime() -
          new Date(a.created_date as Date).getTime()
      );
    } else {
      return filteredTickets.sort(
        (a, b) =>
          new Date(a.created_date as Date).getTime() -
          new Date(b.created_date as Date).getTime()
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
    const targettedTicketIndex = this.pendingTickets.findIndex((ticket) => {
      return ticket.id === +ticketId;
    });
    if (targettedTicketIndex < 0) {
      return;
    }
    this.pendingTickets[targettedTicketIndex].status = status;
    this.treatedTickets = [
      this.pendingTickets[targettedTicketIndex],
      ...this.treatedTickets,
    ];
    this.pendingTickets = this.pendingTickets.filter(
      (ticket) => ticket.id !== +ticketId
    );
  }

  onGroupOrTeacherChange() {
    this.getTickets();
  }
}
