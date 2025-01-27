import {Component, OnInit} from '@angular/core';
import {Group} from "../../../features/groups/models/group";
import {TableGroupsAdminComponent} from "./table/table-groups.component";
import {GroupAdminService} from "../services/group-admin.service";
import {FormGroupAdminComponent} from "./form/form-group.component";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {User} from "../../../features/users/models/user";
import {UserService} from "../../../features/users/services/user.service";
import {AuthService} from "../../../core/services/auth.service";
import {AdminService} from "../../admin.service";

@Component({
  selector: 'app-groups-admin',
  standalone: true,
  imports: [
    TableGroupsAdminComponent,
    CommonComponentComponent,
    FormGroupAdminComponent
  ],
  templateUrl: './groups-admin.component.html',
  styleUrl: './groups-admin.component.css'
})
export class GroupsAdminComponent implements OnInit {
  loading: boolean = false;
  errorMessage: string | undefined;
  groups: Group[] = [];
  currentUser?: User;
  constructor(
    private userService: UserService,
    private groupService: GroupAdminService,
    private authService: AuthService,
    private adminService: AdminService,
  ) {
  }

  getNewGroup(event: Group | null) {
    if (event) {
      this.groups.push(event);
    }
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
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
