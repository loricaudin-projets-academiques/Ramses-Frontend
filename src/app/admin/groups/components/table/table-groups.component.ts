import {Component, Input} from '@angular/core';
import {Group} from "../../../../features/groups/models/group";
import {RouterLink} from "@angular/router";
import {GroupAdminService} from "../../services/group-admin.service";
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";

@Component({
  selector: 'app-table-groups-admin',
  standalone: true,
  imports: [
    TemplateTableComponent,
    RouterLink,
  ],
  templateUrl: './table-groups.component.html',
  styleUrl: './table-groups.component.css'
})
export class TableGroupsAdminComponent {
  @Input() groups: Group[] = []
  headers: string[] = [
    'Nom',
    'Semestre',
  ]
  constructor(
    private groupService: GroupAdminService,
  ) {
  }
  deleteGroup(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer le groupe ?')) {
      this.groupService.deleteGroupeById(id).subscribe(group => {
        const index = this.groups.findIndex(groupFind => {
          return groupFind.id === group.id;
        })
        if (index > -1) {
          this.groups.splice(index, 1);
        }
      })
    }
  }
}
