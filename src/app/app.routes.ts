import { Routes } from '@angular/router';
import {RedirectionComponent} from "./shared/components/redirection/redirection.component";
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'mesnotes', component: NotesComponent },
  { path: 'redirection', component: RedirectionComponent },
];
