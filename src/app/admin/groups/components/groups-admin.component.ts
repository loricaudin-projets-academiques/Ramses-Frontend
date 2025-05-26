import {Component, OnInit} from '@angular/core';
import {Group} from "../../../features/groups/models/group";
import {TableGroupsAdminComponent} from "./table/table-groups.component";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {Field} from "../../../shared/components/common-form/models/field";
import {AdminAbstractComponent} from "../../admin-abstract.component";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
import {MenuItem} from "../../../shared/models/menu-item";
import {FormGroupAdminComponent} from "./form/form-group-admin.component";
import { ResearchBarComponent } from "@shared/components/research-bar/research-bar.component";

@Component({
  selector: 'app-groups-admin',
  standalone: true,
  imports: [
    TableGroupsAdminComponent,
    CommonComponentComponent,
    TemplateModalComponent,
    FormGroupAdminComponent,
    ResearchBarComponent
],
  templateUrl: './groups-admin.component.html',
  styleUrl: './groups-admin.component.css'
})
export class GroupsAdminComponent extends AdminAbstractComponent implements OnInit {
  groups: Group[] = [];
  fields:Field[] = []
  searchQuery = '';
  menuItempsModalAjouter: MenuItem[] = [
    {
      side: false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('groupsubmit');
        if (submit) {
          submit.click();
        }
      },
    }
  ]
  constructor(
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin',
      },
    ]
  }
  onSoftErrorMessage(message: string | undefined): void {
    this.softErrorMessage = message;
  }
  onCreateGroup(group: Group) {
    this.groups.push(group);
    const modal = document.getElementById("static-modal");
    if (modal) {
      modal.classList.add("hidden");
    }
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    console.log("q",query)
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      // this.adminService.checkPermissions(user);
      this.groupAdminService.getAllGroups().subscribe({
        next: (groups: Group[]) => {
          this.groups = groups;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error: (error) => {
          this.groups = [];
          this.errorMessage = error.error.message;
          this.loading = false;
        }
      });
    });

  }
}
