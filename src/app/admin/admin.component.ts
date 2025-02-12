import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../shared/components/common-component/common-component.component";
import {filter} from "rxjs";
import {Note} from "../features/notes/models/note";
import {Group} from "../features/groups/models/group";
import {User} from "../features/users/models/user";
import {SecondRole} from "../features/second-role/models/second-role";
import {TableUsersAdminComponent} from "./users/components/table/table-users.component";
import {TableSecondRolesComponent} from "./second-role/components/table/table-second-roles.component";
import {TableGroupsAdminComponent} from "./groups/components/table/table-groups.component";
import {TableNoteAdminComponent} from "../features/notes/components/table/table-note.component";
import {AdminAbstractComponent} from "./admin-abstract.component";
// Faire hide input
@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    TableGroupsAdminComponent,
    CommonComponentComponent,
    TableNoteAdminComponent,
    TableUsersAdminComponent,
    TableSecondRolesComponent,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent extends AdminAbstractComponent implements OnInit {
  groups: Group[] = []
  notes: Note[] = []
  users: User[] = []
  secondRoles: SecondRole[] = []
  constructor() {
    super();
    this.menuItems = [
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
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.softErrorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      this.groupAdminService.getAllGroups().subscribe(
        groups => {
          this.groups = groups;
          this.loading = false;
          this.errorMessage = undefined;
          this.softErrorMessage = undefined;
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
