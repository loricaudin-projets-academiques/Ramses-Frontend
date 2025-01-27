import {Component, Input} from '@angular/core';
import {User} from "../../../../features/users/models/user";
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {RouterLink} from "@angular/router";
import {DatePipe, TitleCasePipe, UpperCasePipe} from "@angular/common";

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
      'Crée le',
      'Mis à jour le',
      'Groupe'
  ]

}
