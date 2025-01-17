import { Routes } from '@angular/router';
import {RedirectionComponent} from "./redirection/redirection.component";
import {NotesComponent} from "./notes/notes.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'mesnotes', component: NotesComponent },
  { path: 'redirection', component: RedirectionComponent },
];
