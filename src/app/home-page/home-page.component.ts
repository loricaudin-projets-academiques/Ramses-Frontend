import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../shared/components/common-component/common-component.component";
import {AbstractComponent} from "../shared/components/common-component/abstract/abstract.component";
import {EditEdtComponent} from "../features/edt/pages/edit-edt/edit-edt.component";
import {User} from "../features/users/models/user";
import {filter} from "rxjs";
import {UserService} from "../features/users/services/user.service";
import {Role} from "../features/users/models/role";
import {TableNoteAdminComponent} from "../admin/notes/components/table/table-notes-admin.component";
import {Note} from "../features/notes/models/note";
import {NoteService} from "../features/notes/services/note.service";
import {TableNoteComponent} from "../features/notes/components/table/table-note.component";
import {TemplateTableComponent} from "../shared/components/template-table/template-table.component";
import {NgIf} from "@angular/common";
import {RouterLink} from "@angular/router";
import {NoteAdminService} from "../admin/notes/services/note-admin.service";

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableNoteComponent,
    TemplateTableComponent,
    NgIf,
    RouterLink
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent extends AbstractComponent implements OnInit {
  currentUser?: User;
  notes: Note[] = [];
  headers: string[] = [
    'Modules'
  ]
  constructor(
    private userService: UserService,
    private noteService: NoteService,
    private noteAdminService: NoteAdminService,
  ) {
    super();
    this.titlePage = '<i class="fa-solid fa-house"></i> Acceuil'
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.successMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
        this.currentUser = user;
        if (user?.role == Role.TEACHER) {
          this.noteService.getNotesOfTeacher(user.id).subscribe({
            next: data => {
              this.notes = data;
            },
            error: err => {
              this.notes = [];
              this.errorMessage = err.error.message;
            }
          })
        } else if (user.role == Role.ADMIN) {
          this.noteAdminService.getAllNotes().subscribe({
            next: data => {
              this.notes = data;
            },
            error: err => {
              this.notes = [];
              this.errorMessage = err.error.message;
            }
          })
        }
        this.loading = false;

    })
  }

  protected readonly Role = Role;
}
