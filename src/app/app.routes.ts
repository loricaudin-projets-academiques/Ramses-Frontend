import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
<<<<<<< HEAD
import { NoteEditComponent } from './features/notes/components/note-edit/note-edit.component';
=======
import {GestionAdminComponent} from "./shared/components/gestion-admin/gestion-admin.component";
import {GroupsComponent} from "./features/groups/components/groups.component";
import {EditGroupComponent} from "./features/groups/components/edit/edit-group.component";
>>>>>>> 74cca0d5ff7ad0588ec3a1aab98f3e32618fafd3

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'note/:id/edit', component: NoteEditComponent},
  { path: 'mesnotes', component: NotesComponent },
  { path: 'gestion-admin', component: GestionAdminComponent },
  { path: 'groups', component: GroupsComponent },
  { path: 'group/:id/edit', component: EditGroupComponent },
];
