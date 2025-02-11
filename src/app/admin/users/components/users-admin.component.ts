import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../shared/components/common-form/common-form.component";
import {TableUsersAdminComponent} from "./table/table-users.component";
import {Field} from "../../../shared/components/common-form/models/field";
import {InputType} from "../../../shared/components/common-form/models/TypeInput";
import {User} from "../../../features/users/models/user";
import {UserService} from "../../../features/users/services/user.service";
import {AuthService} from "../../../core/services/auth.service";
import {AdminService} from "../../admin.service";
import {filter} from "rxjs";
import {UserAdminService} from "../services/user-admin.service";
import {FormGroup} from "@angular/forms";
import {Role} from "../../../features/users/models/role";
import {Router} from "@angular/router";
import {CsvInputComponent} from "../../../shared/components/csv-input/csv-input.component";
import {ParseResult} from "papaparse";
import {MenuItem} from "../../../shared/models/menu-item";
import {Option} from "../../../shared/components/common-form/models/option";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";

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
export class UsersAdminComponent implements OnInit{
  loading: boolean = false;
  softLoading = false;
  errorMessage: string | undefined;
  successMessage: string | undefined;
  users: User[] = [];
  optionsRole: Option[] = [];
  optionsGroup: Option[] = [];
  optionsSecondRole: Option[] = [];
  fields:Field[] = [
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
  ]
  menuItems: MenuItem[] = [
    {
      side: false,
      type: 'back',
      link: '/admin',
    },
  ]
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
    private userService: UserService,
    private userAdminService: UserAdminService,
    private authService: AuthService,
    private adminService: AdminService,
    private router: Router,
  ) {
  }

  onChangeSoftLoading(loading: boolean) {
    this.softLoading = loading;
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^user-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.userAdminService.createUser(cleanedValues).subscribe(
        user => {
          this.loading = false;
          this.errorMessage = undefined;
          this.router.navigate(['/admin/user', user.id, 'show'])
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.loading = false;
          this.errorMessage = error.error.message;
          console.error('Erreur lors de l\'ajout d\'un user : ', error);

        }
      );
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
    const {form, input} = event
    switch (input.id) {
      case "user-role":
        this.fields[5].options = this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(input.value.toLowerCase()));
        const inputSecondRole = document.getElementById('user-secondRoleId') as HTMLInputElement;
        inputSecondRole.value = ''
        inputSecondRole.defaultValue = '';
        form.value['user-secondRoleId'] = '';
        break;
      default:
        break;
    }
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      this.adminService.checkPermissions(user);
      this.optionsRole = this.adminService.getRoleOptions();
      this.optionsGroup = await this.adminService.getGroupOptions();
      this.optionsSecondRole = await this.adminService.getSecondRoleOptions();
      this.fields.push(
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
      )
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
