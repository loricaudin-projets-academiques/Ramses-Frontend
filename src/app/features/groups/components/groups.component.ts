import {Component, OnInit} from '@angular/core';
import {Group} from "../models/group";
import {TableGroupsComponent} from "./table/table-groups.component";
import {User} from "../../users/models/user";
import {UserService} from "../../users/services/user.service";
import {Role} from "../../users/models/role";
import {Router} from "@angular/router";
import {GroupService} from "../services/group.service";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {FormGroupComponent} from "./form/form-group.component";
import {AuthService} from "../../../core/services/auth.service";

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
  currentUser: User | undefined;
  groups: Group[] = [];
  constructor(
    private userService: UserService,
    private groupService: GroupService,
    private router: Router,
    private authService: AuthService,
  ) {
  }

  getNewGroup(event: Group | null) {
    if (event) {
      this.groups.push(event);
    }
  }

  ngOnInit() {
    if (this.currentUser && this.currentUser.role != Role.ADMIN) {
      this.router.navigate(['/']);
    }
    this.loading = true;
    this.errorMessage = undefined;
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
            this.userService.setCurrentUser(user)
            this.groups = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des groupes:', error);
          })
        } else {
          this.groups = [];
          this.errorMessage = error.message;
          this.loading = false;
          console.error('Erreur lors du chargement des groupes:', error);
        }

      },
    )
  }
}
