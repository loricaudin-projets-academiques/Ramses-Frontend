import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {User} from "../../../../features/users/models/user";
import {DatePipe} from "@angular/common";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {AuthService} from "../../../../core/services/auth.service";
import {UserAdminService} from "../../services/user-admin.service";
import {MenuItem} from "../../../../shared/models/menu-item";
import {DomSanitizer, SafeHtml} from "@angular/platform-browser";

@Component({
  selector: 'app-show-user-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    DatePipe,
    RouterLink
  ],
  templateUrl: './show-user.component.html',
  styleUrl: './show-user.component.css'
})
export class ShowUserAdminComponent implements OnInit {
  id: number | null = null;
  user: User | null = null;
  loading: boolean = false;
  errorMessage: string | undefined;
  menuItems: MenuItem[] = [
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
  constructor(
    private route: ActivatedRoute,
    private userAdminService: UserAdminService,
    private authService: AuthService,
    private router: Router,
  ) {

  }
  ngOnInit() {
    const tmpId = this.route.snapshot.paramMap.get('id');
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
