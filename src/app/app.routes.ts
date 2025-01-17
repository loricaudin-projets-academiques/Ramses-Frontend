import { Routes } from '@angular/router';
import {RedirectionComponent} from "./redirection/redirection.component";
import {NotesComponent} from "./notes/notes.component";
import {NoteDetailsComponent} from "./notes/details/details.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'mesnotes', component: NotesComponent },
  { path: 'redirection', component: RedirectionComponent },
];
