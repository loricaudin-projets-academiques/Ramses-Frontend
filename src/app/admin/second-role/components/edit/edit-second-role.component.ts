import {Component, OnInit} from '@angular/core';
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {Field} from "../../../../shared/components/common-form/models/field";
import {FormGroup} from "@angular/forms";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {filter} from "rxjs";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {AdminAbstractComponent} from "../../../admin-abstract.component";
import {FormSecondRoleAdminComponent} from "../form/form-second-role-admin.component";

@Component({
  selector: 'app-edit-second-role-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    FormSecondRoleAdminComponent
  ],
  templateUrl: './edit-second-role.component.html',
  styleUrl: './edit-second-role.component.css'
})
export class EditSecondRoleAdminComponent extends AdminAbstractComponent implements OnInit {
  id: number | null = null;
  secondRole: SecondRole | null = null;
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
  onUpdateSecondRole(secondRole: any) {
    this.router.navigate(['/admin/second-role', secondRole.id, 'show'])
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
              this.loading = false;
              this.errorMessage = undefined;
            },
            error: error => {
              this.secondRole = null;
              this.errorMessage = error.error.message;
              this.loading = false;
            }
        });
      }
    });

  }
}
