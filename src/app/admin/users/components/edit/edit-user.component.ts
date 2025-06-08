import {Component, OnInit} from '@angular/core';
import {User} from "../../../../features/users/models/user";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AdminAbstractComponent} from "../../../admin-abstract.component";
import {FormUserAdminComponent} from "../form/form-user-admin.component";

@Component({
  selector: 'app-edit-user-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    FormUserAdminComponent,
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css'
})
export class EditUserAdminComponent extends AdminAbstractComponent implements OnInit {
  user: User | undefined;
  id: string | null = null;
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
  onUpdateUser(user: User) {
    this.router.navigate(['/admin/user', user.id, 'show'])
  }
  ngOnInit(): void {
    this.loading = true;
    this.id = null;
    this.user = undefined;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      // this.adminService.checkPermissions(user);
      const userId = this.activatedRoute.snapshot.paramMap.get('id');
      if (userId) {
        this.id = userId;
        if (!this.id || this.id === "") {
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
