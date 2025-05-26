import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {TableUsersAdminComponent} from "./table/table-users.component";
import {User} from "../../../features/users/models/user";
import {filter} from "rxjs";
import {CsvInputComponent} from "../../../shared/components/csv-input/csv-input.component";
import {ParseResult} from "papaparse";
import {MenuItem} from "../../../shared/models/menu-item";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
import { ResearchBarComponent } from '@shared/components/research-bar/research-bar.component';
import {AdminAbstractComponent} from "../../admin-abstract.component";
import {FormUserAdminComponent} from "./form/form-user-admin.component";

@Component({
  selector: 'app-users-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableUsersAdminComponent,
    CsvInputComponent,
    TemplateModalComponent,
    FormUserAdminComponent,
    ResearchBarComponent
  ],
  templateUrl: './users-admin.component.html',
  styleUrl: './users-admin.component.css'
})
export class UsersAdminComponent extends AdminAbstractComponent implements OnInit{
  users: User[] = [];
  searchQuery = '';
  menuItempsModalAjouter: MenuItem[] = [
    {
      side: false,
      type: 'save',
      onClick: () => {
          const submit = document.getElementById('usersubmit');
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
  onCreateUser(user: User) {
    this.users.push(user);
    const modal = document.getElementById("static-modal");
    if (modal) {
      modal.classList.add("hidden");
    }
  }
  onInputCsv(result: ParseResult<unknown>) {
    this.loading = true;
    this.errorMessage = undefined;
    this.successMessage = undefined;
    this.userAdminService.createUsersCsv(result.data).subscribe({
      next: (data) => {
        this.loading = false;
        this.successMessage = `Ajout de ${data.length} utilisateurs.`;
        this.users = this.users.concat(data);
        this.errorMessage = undefined;
      },
      error: error => {
        this.loading = false;
        this.errorMessage = error.error.message;
        this.successMessage = undefined;
      }
    })
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      // this.adminService.checkPermissions(user);
      this.userAdminService.getAllUsers().subscribe({
        next: users => {
          this.users = users;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error: error => {
          this.users = [];
          this.errorMessage = error.error.message;

          this.loading = false;
          }
      });
    })
  }
}
