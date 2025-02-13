import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import { NoteEditComponent } from './features/notes/components/note-edit/note-edit.component';
import {adminGuard} from "./core/guards/admin.guard";
import { AvailableTeacherComponent } from './features/edt/pages/available-teacher/available-teacher.component';
import { EditEdtComponent } from './features/edt/pages/edit-edt/edit-edt.component';
import { RoomMonitoringComponent } from './features/edt/pages/room-monitoring/room-monitoring.component';
import { AbsenceListComponent } from './features/absence/components/absence-list/absence-list.component';
import { AbsenceFormComponent } from './features/absence/components/absence-form/absence-form.component';
import { PlanningGridComponent } from './features/planification/component/planning-grid/planning-grid.component';
import { RessourceListComponent } from './features/ressource/component/ressource-list/ressource-list.component';
import { RessourceFormComponent } from './features/ressource/component/ressource-form/ressource-form.component';
import { MaquetteFormComponent } from './features/maquette/component/maquette-form/maquette-form.component';
import { MaquetteEditFormComponent } from './features/maquette/component/maquette-edit-form/maquette-edit-form.component';
import { RessourceEditComponent } from './features/ressource/component/ressource-edit/ressource-edit.component';
import { AbsenceEditComponent } from './features/absence/components/absence-edit/absence-edit.component';

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'note/:id/edit', component: NoteEditComponent },
  { path: 'mesnotes', component: NotesComponent },
  {
    path: "admin",
    loadChildren: () => import('./admin/route/admin-routing.module').then((m) => m.AdminRoutingModule),
    canActivate: [adminGuard],
  },
  {
    path: "rgpd",
    loadChildren: () => import('./features/rgpd/rgpd-routing.module').then((m) => m.RgpdRoutingModule),
  },
  {
    path: 'edt',
    children: [
      {
        path: 'available-teacher',
        component: AvailableTeacherComponent,
      },
      {
        path: 'edit-edt',
        component: EditEdtComponent,
      },
      {
        path: 'room-monitoring',
        component: RoomMonitoringComponent,
      }
    ],
  },

  {
    path: 'planning',
    component: PlanningGridComponent
  },
  {
    path: 'ressource',
    component: RessourceListComponent
  },
  {
    path: 'ressources/maquettes/:maquetteId/ressources/new',
    component: RessourceFormComponent
  },
  {
    path: 'maquettes/new',
    component: MaquetteFormComponent
  },
  {
    path: 'ressource/edit/:idRessource',
    component: RessourceEditComponent
  },
  {
    path: 'maquettes/edit/:maquetteId',
    component: MaquetteEditFormComponent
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
      { path: 'edit/:id', 
        component: AbsenceEditComponent,
       }
    ]
  }
];
