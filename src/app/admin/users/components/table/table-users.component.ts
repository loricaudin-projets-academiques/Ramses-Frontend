import {Component, Input} from '@angular/core';
import {User} from "../../../../features/users/models/user";
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {RouterLink} from "@angular/router";
import {DatePipe, TitleCasePipe, UpperCasePipe} from "@angular/common";
import {UserAdminService} from "../../services/user-admin.service";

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
  @Input() users: User[] = []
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
  ) {}


  deleteUser(id: number) {
    this.userAdminService.deleteUserById(id).subscribe(user => {
      const index = this.users.findIndex(userFind => {
        return userFind.id === user.id;
      })
      if (index > -1) {
        this.users.splice(index, 1);
      }
    })
  }
}
