import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../shared/components/common-form/common-form.component";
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

@Component({
  selector: 'app-users-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
    TableUsersAdminComponent,
    CsvInputComponent,
    TemplateModalComponent
  ],
  templateUrl: './users-admin.component.html',
  styleUrl: './users-admin.component.css'
})
export class UsersAdminComponent extends AdminAbstractComponent implements OnInit{
  users: User[] = [];
  optionsRole: Option[] = [];
  optionsGroup: Option[] = [];
  optionsSecondRole: Option[] = [];
  fields:Field[] = []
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
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.softErrorMessage = undefined;
      this.successMessage = undefined;
      this.errorMessage = undefined;
      this.softLoading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^user-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.userAdminService.createUser(cleanedValues).subscribe({
        next: async user => {
          this.softLoading = false;
          this.softErrorMessage = undefined;
          this.users.push(user);
          this.successMessage = `Utilisateur ${user.firstName} ${user.lastName} (${user.id}) crée avec succes.`
          await this.resetFields(form);
          const modal = document.getElementById("static-modal");
          if (modal) {
            modal.classList.add("hidden");
          }
        },
        error: error => {
          this.loading = false;
          this.softErrorMessage = error.error.message;
        }
      });
    } else {
      this.errorMessage = 'Formulaire invalide';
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

  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {
    this.userAdminService.onInputChange(event.form, event.input, this.fields, this.optionsSecondRole);
  }

  async createFields() {
    this.optionsRole = this.optionsService.getRoleOptions();
    this.optionsGroup = await this.optionsService.getGroupOptions();
    this.optionsSecondRole = await this.optionsService.getSecondRoleOptions();
    this.fields = [
      {
        name: "user-casId",
        type: InputType.Text,
        label: "Identifiant Universitaire",
        required: true,
        default: "",
        detectChanges: false,
      },
      {
        name: "user-lastName",
        type: InputType.Text,
        label: "Nom de famille",
        required: true,
        default: "",
        detectChanges: false,
      },
      {
        name: "user-firstName",
        type: InputType.Text,
        label: "Prénom",
        required: true,
        default: "",
        detectChanges: false,
      },
      {
        name: "user-email",
        type: InputType.Text,
        label: "E-Mail",
        required: true,
        default: "",
        detectChanges: false,
      },
      {
        name: "user-role",
        type: InputType.Select,
        label: "Role",
        required: true,
        default: Role.STUDENT,
        options: this.optionsRole,
        detectChanges: true,
      },
      {
        name: "user-secondRoleId",
        type: InputType.Select,
        label: "Deuxième rôle",
        required: false,
        default: "",
        options: this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(Role.STUDENT.toLowerCase())),
        detectChanges: false,
      },
      {
        name: "user-groupId",
        type: InputType.Select,
        label: "Groupe",
        required: false,
        default: "",
        options: this.optionsGroup,
        detectChanges: false,
      },

    ];
  }
  async resetFields(form: FormGroup) {
    const {roleOptions, secondRoleOptions, groupOptions} = await this.userAdminService.resetInputs(form, this.fields);
    this.optionsRole = roleOptions;
    this.optionsSecondRole = secondRoleOptions;
    this.optionsGroup = groupOptions;
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      this.adminService.checkPermissions(user);
      await this.createFields();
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
