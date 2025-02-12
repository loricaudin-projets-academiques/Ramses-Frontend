import {Component, OnInit} from '@angular/core';
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {Field} from "../../../../shared/components/common-form/models/field";
import {FormGroup} from "@angular/forms";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {filter} from "rxjs";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {AdminAbstractComponent} from "../../../admin-abstract.component";

@Component({
  selector: 'app-edit-second-role-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent
  ],
  templateUrl: './edit-second-role.component.html',
  styleUrl: './edit-second-role.component.css'
})
export class EditSecondRoleAdminComponent extends AdminAbstractComponent implements OnInit {
  id: number | null = null;
  secondRole: SecondRole | null = null;
  fields:Field[] = []
  constructor(
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'save',
        onClick: () => {
          const submit = document.getElementById('secondrolesubmit');
          if (submit) {
            submit.click();
          }
        }
      },
      {
        side: false,
        type: 'delete',
        onClick: () => {
          if (this.secondRole && confirm('Êtes-vous sûr de vouloir supprimer ce rôle ?')) {
            this.softLoading = true;
            this.secondRoleService.deleteSecondRoleById(this.secondRole?.id).subscribe({
              next: () => this.router.navigate(['/admin/second-roles']),
              error: error => {
                this.softErrorMessage = error.error.message
                this.softLoading = false;
              }
            });
          }
        }
      }
    ]
  }
  onSubmit(form: FormGroup) {
    this.softLoading = true;
    this.softErrorMessage = undefined;
    this.successMessage = undefined;
    if (form.valid && this.secondRole && this.secondRole.id) {
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^second-role-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.secondRoleService.updateSecondRoleById(this.secondRole?.id, cleanedValues).subscribe({
          next: secondRole => this.router.navigate(['/admin/second-role', secondRole.id, 'show']),
          error: error => {
              this.softLoading = false;
              this.softErrorMessage = error.error.message;
          }
      });
    } else {
      this.softErrorMessage = 'Formulaire non valide';
    }
  }
  ngOnInit() {
    this.secondRole = null;
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      const secondRoleIdId = this.activatedRoute.snapshot.paramMap.get('id');
      if (secondRoleIdId) {
        this.id = parseInt(secondRoleIdId);
        if (isNaN(this.id)) {
          this.id = null;
          this.router.navigate(['/']);
        }
      }
      const secondRoleObservable = this.secondRoleService.getSecondRoleById(this.id);
      if (secondRoleObservable) {
        secondRoleObservable.subscribe({
            next: secondRole => {
              this.secondRole = secondRole;
              const optionsRole = this.optionsService.getRoleOptions();
              this.fields.push(
                {
                  name: "second-role-name",
                  type: InputType.Text,
                  label: "Nom",
                  required: true,
                  default: secondRole.name,
                  detectChanges: false,
                },
                {
                  name: "second-role-mainRole",
                  type: InputType.Select,
                  label: "Role",
                  required: true,
                  default: secondRole.mainRole,
                  options: optionsRole,
                  detectChanges: false,
                },
              )
              this.loading = false;
              this.errorMessage = undefined;
            },
            error: error => {
              this.secondRole = null;
              this.errorMessage = error.message;
              this.loading = false;
            }
        });
      }
    });

  }
}
