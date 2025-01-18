import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import {GestionAdminComponent} from "./shared/components/gestion-admin/gestion-admin.component";
import {GroupsComponent} from "./features/groups/components/groups.component";
import {EditGroupComponent} from "./features/groups/components/edit/edit-group.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'mesnotes', component: NotesComponent },
  { path: 'gestion-admin', component: GestionAdminComponent },
  { path: 'groups', component: GroupsComponent },
  { path: 'group/:id/edit', component: EditGroupComponent },
];
