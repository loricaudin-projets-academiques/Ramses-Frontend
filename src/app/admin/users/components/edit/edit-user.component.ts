import {Component, OnInit} from '@angular/core';
import {FormUserAdminComponent} from "../form/form-user.component";
import {User} from "../../../../features/users/models/user";
import {filter} from "rxjs";
import {Group} from "../../../../features/groups/models/group";
import {UserService} from "../../../../features/users/services/user.service";
import {AdminService} from "../../../admin.service";
import {ActivatedRoute, Router} from "@angular/router";
import {UserAdminService} from "../../services/user-admin.service";
import {AuthService} from "../../../../core/services/auth.service";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {FormGroupAdminComponent} from "../../../groups/components/form/form-group.component";

@Component({
  selector: 'app-edit-user-admin',
  standalone: true,
  imports: [
    FormUserAdminComponent,
    CommonComponentComponent,
    FormGroupAdminComponent
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css'
})
export class EditUserAdminComponent implements OnInit {
  loading: boolean = false;
  user: User | undefined;
  errorMessage: string | undefined;
  id: number | null = null;
  constructor(
    private userAdminService: UserAdminService,
    private userService: UserService,
    private adminService: AdminService,
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router,
  ) {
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
      const userId = this.route.snapshot.paramMap.get('id');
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
        userObservable.subscribe(
          (user: User) => {
            this.user = user;
            this.loading = false;
            this.errorMessage = undefined;
          },
          (error: any) => {
            const notConnected = this.authService.getNotConnectedUser(error);
            if (notConnected) {
              notConnected.subscribe(user => {
                this.userService.setCurrentUser(user);
                window.location.reload();
              })
            } else {
              this.errorMessage = error.message;
              this.loading = false;
              console.error('Erreur lors du chargement du group:', error);
            }
          }
        )
      }
    });
  }
}
