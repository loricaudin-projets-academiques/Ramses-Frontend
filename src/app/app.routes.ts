import { Routes } from '@angular/router';
import { adminGuard } from '@core/guards/admin.guard';
import { notesGuard } from '@core/guards/notes.guard';
import { AvailableTeacherComponent } from './features/edt/pages/available-teacher/available-teacher.component';
import { AbsenceListComponent } from './features/absence/components/absence-list/absence-list.component';
import { AbsenceFormComponent } from './features/absence/components/absence-form/absence-form.component';
import { PlanningGridComponent } from './features/planification/component/planning-grid/planning-grid.component';
import { RessourceListComponent } from './features/ressource/component/ressource-list/ressource-list.component';
import { RessourceFormComponent } from './features/ressource/component/ressource-form/ressource-form.component';
import { MaquetteFormComponent } from './features/maquette/component/maquette-form/maquette-form.component';
import { RessourceEditComponent } from './features/ressource/component/ressource-edit/ressource-edit.component';
import { HomePageComponent } from './home-page/home-page.component';
import { AbsenceEditComponent } from './features/absence/components/absence-edit/absence-edit.component';
import { PageNotFoundComponent } from '@shared/components/page-not-found/page-not-found.component';
import { ValidatedHoursComponent } from './features/schedule/component/validated-hours/validated-hours.component';
import { ValidatedHoursAllComponent } from './features/schedule/component/validated-hours-all/validated-hours-all.component';
import { AdminValidateSessionsComponent } from './features/schedule/admin-validate-sessions/admin-validate-sessions.component';
import { MainEdtComponent } from './features/edt/pages/main-edt/main-edt.component';
import { MaquetteShowRessourcesComponent } from './features/maquette/component/maquette-show-ressources/maquette-show-ressources.component';
import { YearsComponent } from './features/year/years/years.component';
import { FormYearComponent } from './features/year/form-year/form-year.component';
import { SemestersComponent } from './features/semester/semesters/semesters.component';
import { FormSemesterComponent } from './features/semester/form-semester/form-semester.component';
import { EdtComponent } from './features/edt/pages/edt/edt.component';
import { PageAccessDeniedComponent } from '@shared/components/page-access-denied/page-access-denied.component';
import { PageInternalServerErrorComponent } from '@shared/components/page-internal-server-error/page-internal-server-error.component';
import { AuthBlockGuard } from '@core/guards/auth-block.guard';
import { ContributorsComponent } from './contributors/contributors.component';
import { AdminAvailabilityComponent } from './features/edt/pages/admin-availability/admin-availability.component';
import { TicketsPageComponent } from './features/edt/pages/tickets-page/tickets-page.component';
import { StatsComponent } from './features/edt/pages/stats/stats.component';
import { RoomStatisticsComponent } from './features/edt/pages/room-statistics/room-statistics.component';
import { LeftMenuComponent } from './features/edt/pages/left-menu/left-menu.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  {
    path: 'notes',
    loadChildren: () =>
      import('./features/notes/notes-routing.module').then(
        (m) => m.NotesRoutingModule
      ),
    canActivate: [notesGuard],
  },
  {
    path: 'mail',
    loadChildren: () =>
      import('./features/mail/mail-routing.module').then(
        (m) => m.MailRoutingModule
      ),
    canActivate: [AuthBlockGuard],
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/route/admin-routing.module').then(
        (m) => m.AdminRoutingModule
      ),
    canActivate: [adminGuard],
  },
  {
    path: 'rgpd',
    loadChildren: () =>
      import('./features/rgpd/rgpd-routing.module').then(
        (m) => m.RgpdRoutingModule
      ),
  },
  {
    path: 'edt',
    component: LeftMenuComponent,
    children: [
      {
        path: 'available-teacher',
        component: AvailableTeacherComponent,
      },
      {
        path: 'edit-edt',
        component: EdtComponent,
      },
      {
        path: 'room-monitoring',
        component: RoomStatisticsComponent,
      },
      {
        path: 'admin-availability',
        component: AdminAvailabilityComponent,
      },
      {
        path: '',
        component: MainEdtComponent,
      },
      {
        path: 'tickets',
        component: TicketsPageComponent,
      },
      {
        path: 'stats',
        component: StatsComponent,
      },
    ],
  },

  {
    path: 'planning/:teacherId',
    component: PlanningGridComponent,
  },
  { path: 'planning', component: PlanningGridComponent },
  {
    path: 'ressource',
    component: RessourceListComponent,
  },
  {
    path: 'ressources/maquettes/:maquetteId/new',
    component: RessourceFormComponent,
  },
  {
    path: 'ressources/maquettes/new',
    component: RessourceFormComponent,
  },
  {
    path: 'maquettes/new',
    component: MaquetteFormComponent,
  },
  {
    path: 'ressources/edit/:idRessource',
    component: RessourceEditComponent,
  },
  {
    path: 'maquettes/:maquetteId/ressources',
    component: MaquetteShowRessourcesComponent,
  },
  {
    path: 'maquettes/edit/:maquetteId',
    component: MaquetteFormComponent,
  },
  {
    path: 'years',
    component: YearsComponent,
  },
  {
    path: 'years/new',
    component: FormYearComponent,
  },
  {
    path: 'years/edit/:id',
    component: FormYearComponent,
  },
  {
    path: 'semesters',
    component: SemestersComponent,
  },
  {
    path: 'semesters/new',
    component: FormSemesterComponent,
  },
  {
    path: 'semesters/edit/:id',
    component: FormSemesterComponent,
  },
  {
    path: 'absences',
    children: [
      {
        path: '',
        component: AbsenceListComponent,
      },
      {
        path: 'new',
        component: AbsenceFormComponent,
      },
      { path: 'edit/:id', component: AbsenceEditComponent },
    ],
  },

  {
    path: 'stages',
    loadChildren: () =>
      import('./sa/sa-routing.module').then((m) => m.SaRoutingModule),
  },

  {
    path: 'schedule/validated/:teacherId/resource/:resourceId',
    component: ValidatedHoursComponent,
  },
  {
    path: 'schedule/validated/professor/:teacherId/all',
    component: ValidatedHoursAllComponent,
  },
  {
    path: 'schedule/validate',
    component: AdminValidateSessionsComponent,
    canActivate: [adminGuard],
  },
  {
    path: 'contributors',
    component: ContributorsComponent,
  },
  {
    path: 'access-denied',
    component: PageAccessDeniedComponent,
  },
  {
    path: 'internal-server-error',
    component: PageInternalServerErrorComponent,
  },
  {
    path: 'contributors',
    component: ContributorsComponent,
  },
  {
    path: 'access-denied',
    component: PageAccessDeniedComponent,
  },
  {
    path: 'internal-server-error',
    component: PageInternalServerErrorComponent,
  },
  // Add the error 404 route
  {
    path: '**',
    component: PageNotFoundComponent,
  },
];
