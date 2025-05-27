import { Component, OnInit, WritableSignal } from '@angular/core';
import { CommonComponentComponent } from '../../../../shared/components/common-component/common-component.component';
import { User } from '../../../../features/users/models/user';
import { AsyncPipe, DatePipe } from '@angular/common';
import { AdminAbstractComponent } from '../../../admin-abstract.component';
import { AccessService } from 'app/features/users/services/access.service';
import { AccessEnum } from 'app/features/users/models/access.enum';

@Component({
  selector: 'app-show-user-admin',
  standalone: true,
  imports: [CommonComponentComponent, DatePipe, AsyncPipe],
  templateUrl: './show-user.component.html',
  styleUrl: './show-user.component.css',
})
export class ShowUserAdminComponent
  extends AdminAbstractComponent
  implements OnInit
{
  id: string | null = null;
  user: User | null = null;
  AccessEnum = AccessEnum;

  constructor(public accessService: AccessService) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin/users',
      },
      {
        side: false,
        type: 'delete',
        onClick: () => {
          if (
            this.user &&
            confirm("Êtes-vous sûr de vouloir supprimer l'utilisateur ?")
          ) {
            this.userAdminService.deleteUserById(this.user.id).subscribe({
              next: () => {
                this.router.navigate(['/admin/users']);
              },
              error: (error) => {
                this.softErrorMessage = error.error.message;
                this.softLoading = false;
              },
            });
          }
        },
      },
      {
        side: false,
        type: 'edit',
        onClick: () => {
          if (this.user) {
            this.router.navigate(['/admin/user', this.user.id, 'edit']);
          }
        },
      },
    ];
  }
  ngOnInit() {
    const tmpId = this.activatedRoute.snapshot.paramMap.get('id');
    this.user = null;
    this.loading = true;
    this.errorMessage = undefined;
    if (tmpId) {
      this.id = tmpId;
      if (!this.id || this.id === '') {
        this.id = null;
        this.router.navigate(['/']);
      }
    }

    this.userAdminService.getUserById(this.id).subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;
        this.errorMessage = undefined;
      },
      error: (error) => {
        this.user = null;
        this.loading = false;
        this.errorMessage = error.error.message;
      },
    });
  }
}
