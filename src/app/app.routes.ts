import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import { NoteEditComponent } from './features/notes/components/note-edit/note-edit.component';
import {adminGuard} from "./core/guards/admin.guard";
import {CsvReaderComponent} from "./test/test.component";
import { HomeComponent } from '@sa/home/home.component';
import { OffreComponent } from '@sa/offre/offre.component';
import { OffreDetailComponent } from '@sa/offre-detail/offre-detail.component';
import { DiscussionComponent } from '@sa/discussion/discussion.component';
import { PostulationComponent } from '@sa/postulation/postulation.component';
import { PageNotFoundComponent } from '@shared/components/page-not-found/page-not-found.component';
import {RedirectionComponent} from "./redirection/redirection.component";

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

  // Add the offres route
  {
    path: 'offres',
    component: OffreComponent
  },

  // Add the offre detail route
  {
    path : 'offre/:id',
    component: OffreDetailComponent
  },

  // Add the discussion route
  {
    path: 'discussion',
    component: DiscussionComponent
  },
  {
    path : 'discussions',
    redirectTo: 'discussion'
  },

  // Add the postulation
  {
    path : 'postulation',
    component: PostulationComponent
  },
  {
    path : 'postulations',
    redirectTo: 'postulation'
  },

  // Add the error 404 route
  {
    path: '**',
    component: PageNotFoundComponent
  },
  { path: 'redirection', component: RedirectionComponent },

];
