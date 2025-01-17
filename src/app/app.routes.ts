import { Routes } from '@angular/router';
import {RedirectionComponent} from "./redirection/redirection.component";
import {NoteComponent} from "./notes/note/note.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NoteComponent },
  { path: 'mesnotes', component: NoteComponent },
  { path: 'redirection', component: RedirectionComponent },
];
