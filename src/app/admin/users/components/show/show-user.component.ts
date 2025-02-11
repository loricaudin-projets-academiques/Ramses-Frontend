import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {User} from "../../../../features/users/models/user";
import {DatePipe} from "@angular/common";
import {AdminAbstractComponent} from "../../../admin-abstract.component";

@Component({
  selector: 'app-show-user-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    DatePipe,
  ],
  templateUrl: './show-user.component.html',
  styleUrl: './show-user.component.css'
})
export class ShowUserAdminComponent extends AdminAbstractComponent implements OnInit {
  id: number | null = null;
  user: User | null = null;
  constructor(
  ) {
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
          if (this.user && confirm('Êtes-vous sûr de vouloir supprimer l\'utilisateur ?')) {
            this.userAdminService.deleteUserById(this.user?.id).subscribe(
              (user: User) => {
                this.router.navigate(['/admin/users']);
              }
            )
          }
        }
      },
      {
        side: false,
        type: 'edit',
        onClick: () => {
          if (this.user) {
            this.router.navigate(['/admin/user', this.user.id, 'edit']);
          }
        }
      }
    ]
  }
  ngOnInit() {
    const tmpId = this.activatedRoute.snapshot.paramMap.get('id');
    this.user = null;
    this.loading = true;
    this.errorMessage = undefined;
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/']);
      }
    }

    this.userAdminService.getUserById(this.id).subscribe(
      user => {
        this.user = user;
        this.loading = false;
        this.errorMessage = undefined;
      },
      error => {
        this.authService.getNotConnectedUser(error);
        this.user = null;
        this.loading = false;
        this.errorMessage = this.authService.getErrorMessage(error);
        console.error('Erreur lors du chargement des notes:', error);
      }
    )
  }
}
