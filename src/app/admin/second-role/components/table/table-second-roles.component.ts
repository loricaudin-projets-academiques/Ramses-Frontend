import {Component, EventEmitter, Input, Output} from '@angular/core';
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {SecondRoleAdminService} from "../../services/second-role-admin.service";
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-table-second-roles-admin',
  standalone: true,
  imports: [
    TemplateTableComponent,
    RouterLink,
  ],
  templateUrl: './table-second-roles.component.html',
  styleUrl: './table-second-roles.component.css'
})
export class TableSecondRolesComponent {
  @Input() secondRoles: SecondRole[] = []
  @Output() errorMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() successMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();
  headers: string[] = [
    'Rôle principal',
    'Nom',
  ]
  constructor(
    private secondRoleAdminService: SecondRoleAdminService,
  ) {
  }
  deleteSecondRole(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce rôle ?')) {
      this.errorMessage.emit(undefined);
      this.changeLoading.emit(true);
      this.secondRoleAdminService.deleteSecondRoleById(id).subscribe({
        next: (secondRole) => {
          const index = this.secondRoles.findIndex(secondRoleFind => {
            return secondRoleFind.id === secondRole.id;
          })
          if (index > -1) {
            this.secondRoles.splice(index, 1);
            this.successMessage.emit(`Second Rôle ${secondRole.name} (${secondRole.id}) supprimé`);
          } else {
            this.errorMessage.emit('Second Rôle introuvable dans le tableau')
          }
          this.changeLoading.emit(false);
        },
        error: (error) => {
          this.errorMessage.emit(error.error.message)
          this.changeLoading.emit(false);
        }
      });
    }
  }
}
