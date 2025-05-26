import { Component, OnInit } from '@angular/core';
import { CommonComponentComponent } from '../shared/components/common-component/common-component.component';
import { AbstractComponent } from '../shared/components/common-component/abstract/abstract.component';
import { User } from '../features/users/models/user';
import { filter, firstValueFrom } from 'rxjs';
import { UserService } from '../features/users/services/user.service';
import { NoteService } from '../features/notes/services/note.service';
import { TemplateTableComponent } from '../shared/components/template-table/template-table.component';
import { RouterLink } from '@angular/router';
import { NoteAdminService } from '../admin/notes/services/note-admin.service';
import { AbsenceService } from '../features/absence/service/absence.service';
import { OffreService } from '@sa/services/offre.service';
import { EdtComponent } from '../features/edt/pages/edt/edt.component';
import { AccessService } from 'app/features/users/services/access.service';
import { AsyncPipe } from '@angular/common';
import { AccessEnum } from 'app/features/users/models/access.enum';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TemplateTableComponent,
    EdtComponent,
    RouterLink,
    AsyncPipe,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent extends AbstractComponent implements OnInit {
  currentUser?: User;
  countNotes = 0;
  countAbs = 0;
  countSa = 0;
  headers: string[] = ['Modules'];
  isTeacher = false;
  AccessEnum = AccessEnum;

  constructor(
    private userService: UserService,
    private absenceService: AbsenceService,
    private noteService: NoteService,
    private noteAdminService: NoteAdminService,
    private offreService: OffreService,
    public accessService: AccessService
  ) {
    super();
    this.titlePage = '<i class="fa-solid fa-house"></i> Accueil';
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.successMessage = undefined;
    this.userService.currentUser$
      .pipe(filter((user) => user !== null))
      .subscribe((user) => {
        this.currentUser = user;
        // Elève
        firstValueFrom(
          this.accessService.checkPermission(user.id, AccessEnum.default)
        ).then((res) => {
          return res;
        });
        this.accessService
          .checkPermission(user.id, AccessEnum.default)
          .subscribe((hasAccess) => {
            if (hasAccess) {
              this.offreService.getOffresByStudent().subscribe({
                next: (offres) => {
                  this.countSa = offres.length;
                },
                error: (err) => {
                  this.countSa = 0;
                  this.errorMessage = err.error.message;
                },
              });
            } else {
              this.offreService.getAllOffres().subscribe({
                next: (offres) => {
                  this.countSa = offres.length;
                },
                error: (err) => {
                  this.countSa = 0;
                  this.errorMessage = err.error.message;
                },
              });
            }
          });
        // Admin
        this.accessService
          .checkPermission(user.id, AccessEnum.default)
          .subscribe((hasAccess) => {
            if (hasAccess) {
              this.absenceService.getAbsencesByUserId(user.id).subscribe({
                next: (data) => {
                  this.countAbs = data.length;
                },
                error: (err) => {
                  this.countAbs = 0;
                  this.errorMessage = err.error.message;
                },
              });
            } else {
              this.absenceService.getAllAbsences().subscribe({
                next: (data) => {
                  this.countAbs = data.length;
                },
                error: (err) => {
                  this.countAbs = 0;
                  this.errorMessage = err.error.message;
                },
              });
            }
          });
        // Professeur
        this.accessService
          .checkPermission(user.id, AccessEnum.default)
          .subscribe((hasAccess) => {
            if (hasAccess) {
              this.noteService.getNotesOfTeacher(user.id, true).subscribe({
                next: (data) => {
                  this.countNotes = data;
                },
                error: (err) => {
                  this.countNotes = 0;
                  this.errorMessage = err.error.message;
                },
              });
            }
          });
        // Admin
        this.accessService
          .checkPermission(user.id, AccessEnum.default)
          .subscribe((hasAccess) => {
            if (hasAccess) {
              this.noteAdminService.getAllNotes(true).subscribe({
                next: (data) => {
                  this.countNotes = data;
                },
                error: (err) => {
                  this.countNotes = 0;
                  this.errorMessage = err.error.message;
                },
              });
            }
          });
        this.loading = false;
      });
  }
}
