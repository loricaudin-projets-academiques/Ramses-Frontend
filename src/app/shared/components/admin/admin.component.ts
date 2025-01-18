import {Component, OnInit} from '@angular/core';
import {RouterLink} from "@angular/router";
import {TableGroupsComponent} from "../../../features/groups/components/table/table-groups.component";
import {Group} from "../../../features/groups/models/group";
import {UserService} from "../../../features/users/services/user.service";
import {GroupService} from "../../../features/groups/services/group.service";
import {AuthService} from "../../../core/services/auth.service";
import {AdminService} from "../../services/admin.service";
import {CommonComponentComponent} from "../common-component/common-component.component";
import {initFlowbite} from "flowbite";
import {filter} from "rxjs";


@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    RouterLink,
    TableGroupsComponent,
    CommonComponentComponent,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  loading: boolean = false;
  errorMessage: string | undefined;
  groups: Group[] = []
  constructor(
    private userService: UserService,
    private groupService: GroupService,
    private authService: AuthService,
    private adminService: AdminService,
  ) {
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      initFlowbite()
      this.adminService.checkPermissions(user);
      this.groupService.getAllGroups().subscribe(
        groups => {
          this.groups = groups;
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
            this.groups = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des groupes:', error);
          }
        },
      )
    });

  }
}
