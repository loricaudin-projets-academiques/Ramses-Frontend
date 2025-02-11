import {Component, EventEmitter, Input, Output, SimpleChanges} from '@angular/core';
import { User } from "../../../../features/users/models/user";
import { TemplateTableComponent } from "../../../../shared/components/template-table/template-table.component";
import { RouterLink } from "@angular/router";
import { DatePipe, TitleCasePipe, UpperCasePipe } from "@angular/common";
import { UserAdminService } from "../../services/user-admin.service";
import { MessageRgpdService } from '../../../../rgpd/services/message-rgpd/message-rgpd.service';
import { Observable } from 'rxjs';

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
  @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();

  nbNotifByUser: { id: number, nb: number }[] = [];
  headers: string[] = [
      'CasId',
      'Nom',
      'E-mail',
      'Role',
      'Deuxième Rôle',
      'Crée le',
      'Mis à jour le',
      'Groupe'
  ]

  constructor(
    private userAdminService: UserAdminService,
    private messageRgpdService: MessageRgpdService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['users']) {
      this.setNbNotifByUser();
    }
  }

  deleteUser(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer l\'utilisateur ?')) {
      this.changeLoading.emit(true);
      this.userAdminService.deleteUserById(id).subscribe(user => {
        const index = this.users.findIndex(userFind => {
          return userFind.id === user.id;
        })
        if (index > -1) {
          this.users.splice(index, 1);
        }
        this.changeLoading.emit(false);
      })
    }

  }

  setNbNotifByUser(): void {
    this.users.forEach((user) => {
      this.messageRgpdService.fetchNotifMessageByAdmin(user.id).subscribe((data) => {
        this.nbNotifByUser.push({
          id: user.id,
          nb: data
        })
      })
    })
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
