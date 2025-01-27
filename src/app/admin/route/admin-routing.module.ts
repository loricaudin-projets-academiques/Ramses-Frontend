import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import {AdminComponent} from "../admin.component";
import {EditGroupComponent} from "../groups/components/edit/edit-group.component";
import {NotesAdminComponent} from "../notes/components/notes-admin.component";
import {GroupsAdminComponent} from "../groups/components/groups-admin.component";
import {UsersAdminComponent} from "../users/components/users-admin.component";

const routes: Routes = [
    { path: '', component: AdminComponent },
    { path: 'groups', component: GroupsAdminComponent },
    { path: 'group/:id/edit', component: EditGroupComponent },
    { path: 'notes', component: NotesAdminComponent },
    { path: 'users', component: UsersAdminComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class AdminRoutingModule { }
