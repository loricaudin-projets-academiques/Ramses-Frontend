import {Component, OnInit} from '@angular/core';
import {User} from "../../../../features/users/models/user";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {Field} from "../../../../shared/components/common-form/models/field";
import {FormGroup} from "@angular/forms";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {Option} from "../../../../shared/components/common-form/models/option";
import {AdminAbstractComponent} from "../../../admin-abstract.component";
import {Role} from "../../../../features/users/models/role";

@Component({
  selector: 'app-edit-user-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css'
})
export class EditUserAdminComponent extends AdminAbstractComponent implements OnInit {
  user: User | undefined;
  id: number | null = null;
  optionsRole: Option[] = [];
  optionsGroup: Option[] = [];
  optionsSecondRole: Option[] = [];
  fields:Field[] = []
  constructor(
  ) {
    super();
    this.menuItems = [
    {
      side: false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('usersubmit');
        if (submit) {
          submit.click();
        }
      }
    },
    {
      side: false,
      type: 'delete',
      onClick: () => {
        if (this.user && confirm('Êtes-vous sûr de vouloir supprimer l\'utilisateur ?')) {
          this.softLoading = true;
          this.userAdminService.deleteUserById(this.user.id).subscribe({
            next: () => {this.router.navigate(['/admin/users'])},
            error: (error) => {
              this.softErrorMessage = error.error.message;
              this.softLoading = false;
            }
          });
        }
      }
    }
  ]
  }
  onInputChange(event: {
    form: FormGroup,
    input: HTMLInputElement,
  }) {
    this.userAdminService.onInputChange(event.form, event.input, this.fields, this.optionsSecondRole);
  }
  onSubmit(form: FormGroup) {
    if (form.valid && this.user && this.user.id) {
      this.softLoading = true;
      this.softErrorMessage = undefined;
      this.successMessage = undefined;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^user-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);
      this.userAdminService.updateUserById(this.user?.id, cleanedValues).subscribe({
        next: (user) => this.router.navigate(['/admin/user', user.id, 'show']),
        error: (error) => {
          this.softLoading = false;
          this.softErrorMessage = error.error.message;
        }
      });
    } else {
      this.softErrorMessage = 'Formulaire invalide';
    }
  }
  ngOnInit(): void {
    this.loading = true;
    this.id = null;
    this.user = undefined;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      const userId = this.activatedRoute.snapshot.paramMap.get('id');
      if (userId) {
        this.id = parseInt(userId);
        if (isNaN(this.id)) {
          this.id = null;
          this.errorMessage = 'Mauvais ID';
          this.loading = false;
        }
      }
      const userObservable = this.userAdminService.getUserById(this.id);
      if (userObservable) {
        userObservable.subscribe({
          next: async (user) => {
            this.user = user;
            this.optionsRole = this.optionsService.getRoleOptions();
            this.optionsGroup = await this.optionsService.getGroupOptions();
            this.optionsSecondRole = await this.optionsService.getSecondRoleOptions();
            this.fields.push(
              {
                name: "user-casId",
                type: InputType.Text,
                label: "Identifiant Universitaire",
                required: true,
                default: user.casId,
                detectChanges: false,
              },
              {
                name: "user-lastName",
                type: InputType.Text,
                label: "Nom de famille",
                required: true,
                default: user.lastName,
                detectChanges: false,
              },
              {
                name: "user-firstName",
                type: InputType.Text,
                label: "Prénom",
                required: true,
                default: user.firstName,
                detectChanges: false,
              },
              {
                name: "user-email",
                type: InputType.Text,
                label: "E-Mail",
                required: true,
                default: user.email,
                detectChanges: false,
              },
              {
                name: "user-role",
                type: InputType.Select,
                label: "Role",
                required: true,
                default: user.role,
                options: this.optionsRole,
                detectChanges: true,
              },
              {
                name: "user-secondRoleId",
                type: InputType.Select,
                label: "Deuxième rôle",
                required: false,
                default: user.secondRole?.id,
                options: this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(user.role.toLowerCase())),
                detectChanges: false,
              },
              {
                name: "user-groupId",
                type: InputType.Select,
                label: "Groupe",
                required: false,
                default: user.group?.id,
                options: this.optionsGroup,
                detectChanges: false,
                hide: user.role != Role.STUDENT
              },
            )
            this.loading = false;
            this.errorMessage = undefined;
          },
          error: (error) => {
            this.errorMessage = error.error.message;
            this.loading = false;
          }
        })
      }
    });
  }
}
