import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {GroupAdminService} from "../../../groups/services/group-admin.service";
import {AuthService} from "../../../../core/services/auth.service";
import {SecondRoleAdminService} from "../../services/second-role-admin.service";
import {UserService} from "../../../../features/users/services/user.service";
import {MenuItem} from "../../../../shared/models/menu-item";
import {User} from "../../../../features/users/models/user";

@Component({
  selector: 'app-show-second-role-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    RouterLink
  ],
  templateUrl: './show-second-role.component.html',
  styleUrl: './show-second-role.component.css'
})
export class ShowSecondRoleAdminComponent implements OnInit {
  id: number | null = null;
  secondRole: SecondRole | null = null;
  loading: boolean = false;
  errorMessage: string | undefined;
  menuItems: MenuItem[] = [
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
          this.secondRoleService.deleteSecondRoleById(this.secondRole?.id).subscribe(
            (secondRole) => {
              this.router.navigate(['/admin/second-roles']);
            }
          )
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
  constructor(
    private route: ActivatedRoute,
    private secondRoleService: SecondRoleAdminService,
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {

  }
  ngOnInit() {
    const tmpId = this.route.snapshot.paramMap.get('id');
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
    this.secondRoleService.getSecondRoleById(this.id).subscribe(
      secondRole => {
        this.secondRole = secondRole;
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
          this.secondRole = null;
          this.loading = false;
          this.errorMessage = this.authService.getErrorMessage(error);
          console.error('Erreur lors du chargement des notes:', error);
        }
      }
    )
  }
}
