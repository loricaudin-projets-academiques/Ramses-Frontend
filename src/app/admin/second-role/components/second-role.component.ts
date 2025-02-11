import {Component, OnInit} from '@angular/core';
import {Field} from "../../../shared/components/common-form/models/field";
import {InputType} from "../../../shared/components/common-form/models/TypeInput";
import {SecondRole} from "../../../features/second-role/models/second-role";
import {Role} from "../../../features/users/models/role";
import {AdminService} from "../../admin.service";
import {filter} from "rxjs";
import {UserService} from "../../../features/users/services/user.service";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../shared/components/common-form/common-form.component";
import {FormGroup} from "@angular/forms";
import {SecondRoleAdminService} from "../services/second-role-admin.service";
import {Option} from "../../../shared/components/common-form/models/option";
import {AuthService} from "../../../core/services/auth.service";
import {TableSecondRolesComponent} from "./table/table-second-roles.component";
import {MenuItem} from "../../../shared/models/menu-item";

@Component({
  selector: 'app-second-role-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
    TableSecondRolesComponent,
  ],
  templateUrl: './second-role.component.html',
  styleUrl: './second-role.component.css'
})
export class SecondRoleAdminComponent implements OnInit {
  loading: boolean = false;
  errorMessage: string | undefined;
  secondRoles: SecondRole[] = [];
  fields:Field[] = [
    {
      name: "second-role-name",
      type: InputType.Text,
      label: "Nom",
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
  constructor(
    private adminService: AdminService,
    private userService: UserService,
    private secondRoleAdminService: SecondRoleAdminService,
    private authService: AuthService,
  ) {

  }

  onSubmit(form: FormGroup) {
    this.loading = true;
    this.errorMessage = undefined;
    if (form.valid) {
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^second-role-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.secondRoleAdminService.createSecondRole(cleanedValues).subscribe(
        secondRole => {
          this.loading = false;
          this.errorMessage = undefined;
          this.secondRoles.push(secondRole);
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.loading = false;
          this.errorMessage = error.error.message;
          console.error('Erreur lors de la création d\'un deuxième rôle : ', error);

        }
      )
    } else {
      this.errorMessage = 'Formulaire non valide';
    }
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      const optionsRole = this.adminService.getRoleOptions();
      this.fields.push(
        {
          name: "second-role-mainRole",
          type: InputType.Select,
          label: "Role",
          required: true,
          default: '',
          options: optionsRole,
          detectChanges: false,
        },
      )
      this.secondRoleAdminService.getAllSecondRoles().subscribe(
        secondRoles => {
          this.secondRoles = secondRoles;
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
            this.secondRoles = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des second roles:', error);
          }

        }
      )
    });

  }
}
