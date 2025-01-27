import { Routes } from '@angular/router';
import {NotesComponent} from "./features/notes/components/notes.component";
import {NoteDetailsComponent} from "./features/notes/components/details/details.component";
import {AdminComponent} from "./shared/components/admin/admin.component";
import {GroupsAdminComponent} from "./features/admin/groups/components/groups-admin.component";
import {EditGroupComponent} from "./features/admin/groups/components/edit/edit-group.component";
import {NotesAdminComponent} from "./features/admin/notes/components/notes-admin.component";
import { NoteEditComponent } from './features/notes/components/note-edit/note-edit.component';
import { CreateNoteComponent } from './features/notes/components/create-note/create-note.component';

export const routes: Routes = [
  { path: 'note/teacher/:id', component: NotesComponent },
  { path: 'note/:id/details', component: NoteDetailsComponent },
  { path: 'note/:id/edit', component: NoteEditComponent},
  { path: 'note/create', component: CreateNoteComponent},
  { path: 'mesnotes', component: NotesComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'admin/groups', component: GroupsAdminComponent },
  { path: 'admin/group/:id/edit', component: EditGroupComponent },
  { path: 'admin/notes', component: NotesAdminComponent },
  // { path: 'admin/notes/:id/edit', component: NotesAdminComponent },
];
