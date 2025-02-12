import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {AdminAbstractComponent} from "../../../admin-abstract.component";

@Component({
  selector: 'app-show-second-role-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
  ],
  templateUrl: './show-second-role.component.html',
  styleUrl: './show-second-role.component.css'
})
export class ShowSecondRoleAdminComponent extends AdminAbstractComponent implements OnInit {
  id: number | null = null;
  secondRole: SecondRole | null = null;
  constructor(
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin/second-roles',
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
      },
      {
        side: false,
        type: 'edit',
        onClick: () => {
          if (this.secondRole) {
            this.router.navigate(['/admin/second-role', this.secondRole.id, 'edit']);
          }
        }
      }
    ]
  }
  ngOnInit() {
    const tmpId = this.activatedRoute.snapshot.paramMap.get('id');
    this.secondRole = null;
    this.loading = true;
    this.errorMessage = undefined;
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/']);
      }
    }
    this.secondRoleService.getSecondRoleById(this.id).subscribe({
        next: secondRole => {
          this.secondRole = secondRole;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error: error => {
          this.loading = false;
          this.errorMessage = error.error.message;
        }
    });
  }
}
