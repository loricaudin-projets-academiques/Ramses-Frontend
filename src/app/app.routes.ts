import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import { NoteEditComponent } from './features/notes/components/note-edit/note-edit.component';
import {adminGuard} from "./core/guards/admin.guard";
import {CsvReaderComponent} from "./test/test.component";
import { PageNotFoundComponent } from '@shared/components/page-not-found/page-not-found.component';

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
    loadChildren: () => import('./rgpd/rgpd-routing.module').then((m) => m.RgpdRoutingModule),
  },
  { path: 'test', component: CsvReaderComponent },

  {
    path: "stages",
    loadChildren: () => import('./sa/sa-routing.module').then((m) => m.SaRoutingModule),
  },
  

  // Add the error 404 route
  {
    path: '**',
    component: PageNotFoundComponent
  },

];
