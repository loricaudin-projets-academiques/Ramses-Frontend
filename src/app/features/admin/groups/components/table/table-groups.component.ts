import {Component, Input} from '@angular/core';
import {Group} from "../../models/group";
import {TemplateTableComponent} from "../../../../../shared/components/template-table/template-table.component";
import {RouterLink} from "@angular/router";
import {GroupService} from "../../services/group.service";

@Component({
  selector: 'app-table-groups',
  standalone: true,
  imports: [
    TemplateTableComponent,
    RouterLink,
  ],
  templateUrl: './table-groups.component.html',
  styleUrl: './table-groups.component.css'
})
export class TableGroupsComponent {
  @Input() groups: Group[] = []
  headers: string[] = [
    'Nom',
  ]
  constructor(
    private groupService: GroupService,
  ) {
  }
  deleteGroup(id: number) {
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
