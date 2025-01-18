import {Component, OnInit} from '@angular/core';
import {Group} from "../models/group";
import {TableGroupsComponent} from "./table/table-groups.component";
import {User} from "../../users/models/user";
import {UserService} from "../../users/services/user.service";
import {Role} from "../../users/models/role";
import {NavigationEnd, Router} from "@angular/router";
import {GroupService} from "../services/group.service";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {FormGroupComponent} from "./form/form-group.component";
import {AuthService} from "../../../core/services/auth.service";
import {AdminService} from "../../../shared/services/admin.service";
import {initFlowbite} from "flowbite";
import {filter, take} from "rxjs";

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [
    TableGroupsComponent,
    CommonComponentComponent,
    FormGroupComponent
  ],
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.css'
})
export class GroupsComponent implements OnInit {
  loading: boolean = false;
  errorMessage: string | undefined;
  groups: Group[] = [];
  currentUser?: User;
  constructor(
    private userService: UserService,
    private groupService: GroupService,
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
