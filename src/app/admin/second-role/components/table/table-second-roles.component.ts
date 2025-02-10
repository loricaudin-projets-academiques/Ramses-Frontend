import {Component, Input} from '@angular/core';
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {SecondRoleAdminService} from "../../services/second-role-admin.service";
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {RouterLink} from "@angular/router";
import {TitleCasePipe, UpperCasePipe} from "@angular/common";

@Component({
  selector: 'app-table-second-roles-admin',
  standalone: true,
  imports: [
    TemplateTableComponent,
    RouterLink,
    TitleCasePipe,
    UpperCasePipe
  ],
  templateUrl: './table-second-roles.component.html',
  styleUrl: './table-second-roles.component.css'
})
export class TableSecondRolesComponent {
  @Input() secondRoles: SecondRole[] = []
  headers: string[] = [
    'Rôle principal',
    'Nom',
  ]
  constructor(
    private secondRoleAdminService: SecondRoleAdminService,
  ) {
  }
  deleteSecondRole(id: number) {
    this.secondRoleAdminService.deleteSecondRoleById(id).subscribe(secondRole => {
      const index = this.secondRoles.findIndex(secondRoleFind => {
        return secondRoleFind.id === secondRole.id;
      })
      if (index > -1) {
        this.secondRoles.splice(index, 1);
      }
    })
  }
}
