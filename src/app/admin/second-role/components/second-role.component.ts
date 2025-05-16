import {Component, OnInit} from '@angular/core';
import {SecondRole} from "../../../features/second-role/models/second-role";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {TableSecondRolesComponent} from "./table/table-second-roles.component";
import {AdminAbstractComponent} from "../../admin-abstract.component";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
import {MenuItem} from "../../../shared/models/menu-item";
import {FormSecondRoleAdminComponent} from "./form/form-second-role-admin.component";
import { ResearchBarComponent } from "@shared/components/research-bar/research-bar.component";

@Component({
  selector: 'app-second-role-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableSecondRolesComponent,
    TemplateModalComponent,
    FormSecondRoleAdminComponent,
    ResearchBarComponent
  ],
  templateUrl: './second-role.component.html',
  styleUrl: './second-role.component.css'
})
export class SecondRoleAdminComponent extends AdminAbstractComponent implements OnInit {
  secondRoles: SecondRole[] = [];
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
  onCreateSecondRole (secondRole: SecondRole) {
    this.secondRoles.push(secondRole);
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
      this.adminService.checkPermissions(user);
      this.secondRoleAdminService.getAllSecondRoles().subscribe({
        next: secondRoles => {
          this.secondRoles = secondRoles;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error: error => {
          this.secondRoles = [];
          this.errorMessage = error.error.message;
          this.loading = false;
        }
      });
    });

  }
}
