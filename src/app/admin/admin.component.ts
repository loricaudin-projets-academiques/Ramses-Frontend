import {Component, OnInit} from '@angular/core';
import {RouterLink} from "@angular/router";
import {UserService} from "../features/users/services/user.service";
import {AuthService} from "../core/services/auth.service";
import {AdminService} from "./admin.service";
import {CommonComponentComponent} from "../shared/components/common-component/common-component.component";
import {filter} from "rxjs";
import {NoteService} from "../features/notes/services/note.service";
import {Note} from "../features/notes/models/note";
import {TableNoteComponent} from "../features/notes/components/table/table-note.component";
import {TableGroupsComponent} from "./groups/components/table/table-groups.component";
import {Group} from "../features/groups/models/group";
import {GroupAdminService} from "./groups/services/group-admin.service";
import {User} from "../features/users/models/user";
import {TableUsersComponent} from "./users/components/table-users/table-users.component";
import {UserAdminService} from "./users/services/user-admin.service";
import {NoteAdminService} from "./notes/services/note-admin.service";

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    RouterLink,
    TableGroupsComponent,
    CommonComponentComponent,
    TableNoteComponent,
    TableUsersComponent,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  loading: boolean = false;
  errorMessage: string | undefined;
  groups: Group[] = []
  notes: Note[] = []
  users: User[] = []
  constructor(
    private userService: UserService,
    private userAdminService: UserAdminService,
    private noteService: NoteService,
    private noteAdminService: NoteAdminService,
    private groupAdminService: GroupAdminService,
    private authService: AuthService,
    private adminService: AdminService,
  ) {}
  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      this.groupAdminService.getAllGroups().subscribe(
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
          console.log(users);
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
    });

  }
}
