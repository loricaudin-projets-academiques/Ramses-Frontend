import {Component, EventEmitter, Input, Output, SimpleChanges} from '@angular/core';
import { User } from "../../../../features/users/models/user";
import { TemplateTableComponent } from "../../../../shared/components/template-table/template-table.component";
import { RouterLink } from "@angular/router";
import { DatePipe, TitleCasePipe, UpperCasePipe } from "@angular/common";
import { UserAdminService } from "../../services/user-admin.service";
import { MessageRgpdService } from '../../../../features/rgpd/services/message-rgpd/message-rgpd.service';
import { NotificationRgpdService } from '../../../../features/rgpd/services/notification-rgpd/notification-rgpd.service';

@Component({
  selector: 'app-table-users-admin',
  standalone: true,
  imports: [
    TemplateTableComponent,
    RouterLink,
    TitleCasePipe,
    DatePipe,
    UpperCasePipe,
  ],
  templateUrl: './table-users.component.html',
  styleUrl: './table-users.component.css'
})
export class TableUsersAdminComponent {
  @Input() users: User[] = [];
  @Input() searchQuery = "";
  @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();
  @Output() errorMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() successMessage: EventEmitter<string | undefined> = new EventEmitter();

  nbNotifByUser: { id: number, nb: number }[] = [];
  headers: string[] = [
    'CasId',
    'Nom',
    'E-mail',
    'Rôle',
    'Groupe',
    'Date de naissance',
    'Code ressource (EDT)',
    'Autres',

  ]
  filteredUsers: User[] = [];

  constructor(
    private userAdminService: UserAdminService,
    private messageRgpdService: MessageRgpdService,
    private notificationRgpdService: NotificationRgpdService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['users']) {
      this.filteredUsers = [...this.users]
      this.setNbNotifByUser();
    }
    if(changes['searchQuery']) {
      this.filterUser(this.searchQuery)
    }
  }

  deleteUser(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer l\'utilisateur ?')) {
      this.errorMessage.emit(undefined);
      this.changeLoading.emit(true);
      this.userAdminService.deleteUserById(id).subscribe({
        next: user => {
          const index = this.users.findIndex(userFind => {
            return userFind.id === user.id;
          })
          if (index > -1) {
            this.users.splice(index, 1);
            this.successMessage.emit(`Utilisateur ${user.firstName} ${user.lastName} (${user.id}) supprimé`);
          } else {
            this.errorMessage.emit('Utilisateur introuvable dans le tableau')
          }
          this.changeLoading.emit(false);
        },
        error: (error) => {
          this.errorMessage.emit(error.error.message);
          this.changeLoading.emit(false);
        }
      });
    }

  }

  setNbNotifByUser(): void {
    this.users.forEach((user) => {
      this.messageRgpdService.fetchNbNotifMessageNotViewByAdmin(user.id).subscribe((nbMessage: number) => {
        this.notificationRgpdService.fetchNbNotificationsNotViewByAdmin(user.id).subscribe((nbNotification: number) => {
          this.nbNotifByUser.push({
            id: user.id,
            nb: nbMessage + nbNotification
          })
        });
      })
    })
  }

  filterUser(criteria: string): void {
    this.filteredUsers = this.users.filter(user => 
      user.lastName.toLowerCase().includes(criteria.toLowerCase()) ||
      user.firstName.toLowerCase().includes(criteria.toLowerCase())||
      user.email.toLowerCase().includes(criteria.toLowerCase())||
      user.casId.toLowerCase().includes(criteria.toLowerCase())
    );
  }

  public getNbMessageNotView(userId: number): number {
    const nb = this.nbNotifByUser.find((notif) => notif.id === userId)?.nb;
    if (nb) {
      return nb;
    } else {
      return 0;
    }
  }
}
