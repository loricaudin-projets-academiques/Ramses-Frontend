import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../shared/components/common-component/common-component.component";
import {AbstractComponent} from "../shared/components/common-component/abstract/abstract.component";
import {EditEdtComponent} from "../features/edt/pages/edit-edt/edit-edt.component";
import {User} from "../features/users/models/user";
import {count, filter} from "rxjs";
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
import {AbsenceService} from "../features/absence/service/absence.service";
import {OffreService} from "@sa/services/offre.service";
import {OffreModel} from "@sa/models/offre-model";

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TemplateTableComponent,
    RouterLink
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent extends AbstractComponent implements OnInit {
  currentUser?: User;
  countNotes: number = 0;
  countAbs: number = 0;
  countSa: number = 0;
  headers: string[] = [
    'Modules'
  ]
  constructor(
    private userService: UserService,
    private absenceService: AbsenceService,
    private noteService: NoteService,
    private noteAdminService: NoteAdminService,
    private offreService: OffreService
  ) {
    super();
    this.titlePage = '<i class="fa-solid fa-house"></i> Accueil'
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.successMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
        this.currentUser = user;
        if (user.role == Role.STUDENT) {
            this.offreService.getOffresByStudent().subscribe({
              next: offres => {
                this.countSa = offres.length;
              },
              error: (err) => {
                this.countSa = 0;
                this.errorMessage = err.error.message;
              }
            })
        } else {
          this.offreService.getAllOffres().subscribe({
            next: offres => {
              this.countSa = offres.length;
            },
            error: (err) => {
              this.countSa = 0;
              this.errorMessage = err.error.message;
            }
          })
        }
        if (user.role != Role.ADMIN) {
          this.absenceService.getAbsencesByUserId(user.id).subscribe({
            next: (data) => {
              this.countAbs = data.length;
            },
            error: (err) => {
              this.countAbs = 0;
              this.errorMessage = err.error.message;
            }
          });
        } else {
          this.absenceService.getAllAbsences().subscribe({
            next: (data) => {
              this.countAbs = data.length;
            },
            error: (err) => {
              this.countAbs = 0;
              this.errorMessage = err.error.message;
            }
          });
        }
        if (user?.role == Role.TEACHER) {
          this.noteService.getNotesOfTeacher(user.id, true).subscribe({
            next: data => {
              this.countNotes = data;
            },
            error: err => {
              this.countNotes = 0;
              this.errorMessage = err.error.message;
            }
          })

        }
        if (user.role == Role.ADMIN) {
          this.noteAdminService.getAllNotes(true).subscribe({
            next: data => {
              this.countNotes = data;
            },
            error: err => {
              this.countNotes = 0;
              this.errorMessage = err.error.message;
            }
          })
        }
        this.loading = false;
    })
  }

  protected readonly Role = Role;
}
