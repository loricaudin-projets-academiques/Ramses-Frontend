import {Component, OnInit} from '@angular/core';
import {RouterLink} from "@angular/router";
import {UserService} from "../features/users/services/user.service";
import {AuthService} from "../core/services/auth.service";
import {AdminService} from "./admin.service";
import {CommonComponentComponent} from "../shared/components/common-component/common-component.component";
import {filter} from "rxjs";
import {NoteService} from "../features/notes/services/note.service";
import {Note} from "../features/notes/models/note";
import {TableNoteAdminComponent} from "../features/notes/components/table/table-note.component";
import {TableGroupsAdminComponent} from "./groups/components/table/table-groups.component";
import {Group} from "../features/groups/models/group";
import {GroupAdminService} from "./groups/services/group-admin.service";
import {User} from "../features/users/models/user";
import {TableUsersAdminComponent} from "./users/components/table/table-users.component";
import {UserAdminService} from "./users/services/user-admin.service";
import {NoteAdminService} from "./notes/services/note-admin.service";
import {TableSecondRolesComponent} from "./second-role/components/table/table-second-roles.component";
import {SecondRoleAdminService} from "./second-role/services/second-role-admin.service";
import {SecondRole} from "../features/second-role/models/second-role";
import {MenuItem} from "../shared/models/menu-item";

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    RouterLink,
    TableGroupsAdminComponent,
    CommonComponentComponent,
    TableNoteAdminComponent,
    TableUsersAdminComponent,
    TableSecondRolesComponent,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  loading: boolean = false;
  softLoading: boolean = false;
  errorMessage: string | undefined;
  formErrorMessage: string | undefined;
  groups: Group[] = []
  notes: Note[] = []
  users: User[] = []
  secondRoles: SecondRole[] = []
  menuItems: MenuItem[] = [
    {
      name: 'Gestion utilisateurs',
      link: '/admin/users',
      side: true,
    },
    {
      name: 'Gestion groupes',
      link: '/admin/groups',
      side: true,
    },
    {
      name: 'Gestion deuxième rôle',
      link: '/admin/second-roles',
      side: true,
    },
    {
      name: 'Gestion notes',
      link: '/admin/notes',
      side: true,
    },
  ]
  constructor(
    private userService: UserService,
    private userAdminService: UserAdminService,
    private noteService: NoteService,
    private secondRoleService: SecondRoleAdminService,
    private noteAdminService: NoteAdminService,
    private groupAdminService: GroupAdminService,
    private authService: AuthService,
    private adminService: AdminService,
  ) {}
  onChangeLoading(loading: boolean) {
    this.loading = loading;
  }
  onChangeSoftLoading(loading: boolean) {
    this.softLoading = loading;
  }
  onTableErrorMessage(message: string | undefined): void {
    this.formErrorMessage = message;
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.formErrorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      this.groupAdminService.getAllGroups().subscribe(
        groups => {
          this.groups = groups;
          this.loading = false;
          this.errorMessage = undefined;
          this.formErrorMessage = undefined;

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
      this.noteAdminService.getAllNotes().subscribe(
        notes => {
          this.notes = notes;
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
            this.notes = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des notes:', error);
          }
        },
      )
      this.userAdminService.getAllUsers().subscribe(
        users => {
          this.users = users;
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
            this.users = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des notes:', error);
          }
        },
      )
      this.secondRoleService.getAllSecondRoles().subscribe(
        secondRoles => {
            this.secondRoles = secondRoles;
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
            this.users = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des notes:', error);
          }
        }
      )
    });
  }
}
