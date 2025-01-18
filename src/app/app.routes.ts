import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import {AdminComponent} from "./shared/components/admin/admin.component";
import {GroupsComponent} from "./features/groups/components/groups.component";
import {EditGroupComponent} from "./features/groups/components/edit/edit-group.component";

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'mesnotes', component: NotesComponent },
  { path: 'gestion-admin', component: AdminComponent },
  { path: 'groups', component: GroupsComponent },
  { path: 'group/:id/edit', component: EditGroupComponent },
];
