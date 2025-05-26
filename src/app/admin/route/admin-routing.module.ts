import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import {AdminComponent} from "../admin.component";
import {EditGroupAdminComponent} from "../groups/components/edit/edit-group.component";
import {NotesAdminComponent} from "../notes/components/notes-admin.component";
import {GroupsAdminComponent} from "../groups/components/groups-admin.component";
import {UsersAdminComponent} from "../users/components/users-admin.component";
import {ShowUserAdminComponent} from "../users/components/show/show-user.component";
import {EditUserAdminComponent} from "../users/components/edit/edit-user.component";
import {ShowGroupAdminComponent} from "../groups/components/show/show-group.component";
import { ChatAdminComponent } from '../users/components/chat/chat-admin.component';
import { ShowNoteAdminComponent } from '../notes/components/show-note-admin/show-note-admin.component';
import {EditNoteAdminComponent} from "../notes/components/edit/edit-note-admin.component";

const routes: Routes = [
  { path: '', component: AdminComponent },
  { path: 'groups', component: GroupsAdminComponent },
  { path: 'group/:id/show', component: ShowGroupAdminComponent },
  { path: 'group/:id/edit', component: EditGroupAdminComponent },
  { path: 'notes', component: NotesAdminComponent },
  { path: 'note/:id/show', component: ShowNoteAdminComponent },
  { path: 'note/:id/edit', component: EditNoteAdminComponent },
  { path: 'users', component: UsersAdminComponent },
  { path: 'user/:id/show', component: ShowUserAdminComponent },
  { path: 'user/:id/edit', component: EditUserAdminComponent },
  { path: 'user/:id/chat', component: ChatAdminComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule { }
