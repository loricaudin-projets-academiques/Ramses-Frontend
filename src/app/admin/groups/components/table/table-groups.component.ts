import {Component, EventEmitter, Input, Output, SimpleChanges} from '@angular/core';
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
  @Input() searchQuery = "";
  @Output() errorMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() successMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();
  headers: string[] = [
    'Nom',
    'Semestre',
    'Code ressource (EDT)'
  ]
  filteredGroups: Group[] = [];
  constructor(
    private groupService: GroupAdminService,
  ) {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['groups']) {
      this.filteredGroups = [...this.groups]
    }
    if(changes['searchQuery']) {
      this.filterGroup(this.searchQuery)
    }
  }
  deleteGroup(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer le groupe ?')) {
      this.errorMessage.emit(undefined);
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);
      this.groupService.deleteGroupeById(id).subscribe({
          next: (group) => {
            const index = this.groups.findIndex(groupFind => {
              return groupFind.id === group.id;
            })
            if (index > -1) {
              this.groups.splice(index, 1);
              this.successMessage.emit(`Groupe ${group.name} (${group.id}) supprimé`);
            } else {
              this.errorMessage.emit('Groupe introuvable dans le tableau')
            }
            this.changeLoading.emit(false)
          },
          error: error => {
            this.errorMessage.emit(error.error.message);
            this.changeLoading.emit(false)
          }
      });
    }
  }
  filterGroup(criteria: string): void {
    this.filteredGroups = this.groups.filter(group => 
      group.name.toLowerCase().includes(criteria.toLowerCase()) ||
      group.semester.toLowerCase().includes(criteria.toLowerCase()) ||
      group.resourceCode?.toString().includes(criteria.toLowerCase())
      )
  }

}
