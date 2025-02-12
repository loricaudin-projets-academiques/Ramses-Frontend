import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {TableUsersAdminComponent} from "./table/table-users.component";
import {Field} from "../../../shared/components/common-form/models/field";
import {InputType} from "../../../shared/components/common-form/models/TypeInput";
import {User} from "../../../features/users/models/user";
import {filter} from "rxjs";
import {FormGroup} from "@angular/forms";
import {Role} from "../../../features/users/models/role";
import {CsvInputComponent} from "../../../shared/components/csv-input/csv-input.component";
import {ParseResult} from "papaparse";
import {MenuItem} from "../../../shared/models/menu-item";
import {Option} from "../../../shared/components/common-form/models/option";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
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
    FormUserAdminComponent
  ],
  templateUrl: './users-admin.component.html',
  styleUrl: './users-admin.component.css'
})
export class UsersAdminComponent extends AdminAbstractComponent implements OnInit{
  users: User[] = [];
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
  onUpdateUser(user: User) {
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
    this.userAdminService.createUsersCsv(result.data).subscribe(
      res => {
        this.loading = false;
        this.successMessage = `Ajout de ${res.count} utilisateurs.`;
        this.errorMessage = undefined;
      },
      error => {
        this.loading = false;
        this.errorMessage = error.error.message;
        this.successMessage = undefined;
      }
    )
  }


  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      this.adminService.checkPermissions(user);
      this.userAdminService.getAllUsers().subscribe(
        users => {
          this.users = users;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error => {
          const notConnected = this.authService.getNotConnectedUser(error);
          if (notConnected) {
            notConnected.subscribe(user => {
              this.userService.setCurrentUser(user);
              window.location.reload();
            })
          } else {
            this.users = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des groupes:', error);
          }
        },
      )
    });
  }
}
