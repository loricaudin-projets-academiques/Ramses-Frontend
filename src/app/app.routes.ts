import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import {AdminComponent} from "./admin/admin.component";
import { NoteEditComponent } from './features/notes/components/note-edit/note-edit.component';
import { CreateNoteComponent } from './features/notes/components/create-note/create-note.component';
import {adminGuard} from "./core/guards/admin.guard";
import {TestComponent} from "./test/test.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'note/:id/edit', component: NoteEditComponent},
  { path: 'note/create', component: CreateNoteComponent},
  { path: 'note/:id/edit', component: NoteEditComponent },
  { path: 'mesnotes', component: NotesComponent },
  { path: 'test', component: TestComponent },
  {
    path: "admin",
    loadChildren: () => import('./admin/route/admin-routing.module').then((m) => m.AdminRoutingModule),
    canActivate: [adminGuard],
  },
];
