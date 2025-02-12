import {Component, OnInit} from '@angular/core';
import {Field} from "../../../shared/components/common-form/models/field";
import {InputType} from "../../../shared/components/common-form/models/TypeInput";
import {SecondRole} from "../../../features/second-role/models/second-role";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../shared/components/common-form/common-form.component";
import {FormGroup} from "@angular/forms";
import {TableSecondRolesComponent} from "./table/table-second-roles.component";
import {AdminAbstractComponent} from "../../admin-abstract.component";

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
export class SecondRoleAdminComponent extends AdminAbstractComponent implements OnInit {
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
    this.softLoading = true;
    this.softErrorMessage = undefined;
    if (form.valid) {
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^second-role-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.secondRoleAdminService.createSecondRole(cleanedValues).subscribe({
          next: secondRole => {
            this.softErrorMessage = undefined;
            this.successMessage = `Second rôle ${secondRole.name} crée avec succes`
            this.secondRoles.push(secondRole);
            this.softLoading = false;
          },
          error: error => {
            this.softErrorMessage = error.error.message;
            this.softLoading = false;
          }
      });
    } else {
      this.softErrorMessage = 'Formulaire non valide';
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
