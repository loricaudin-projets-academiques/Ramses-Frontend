import { Routes } from '@angular/router';
import {NoteComponent} from "./notes/note/note.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NoteComponent },
  { path: 'mesnotes', component: NoteComponent },
];
