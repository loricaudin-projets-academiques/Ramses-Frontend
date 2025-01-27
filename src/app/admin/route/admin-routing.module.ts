import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import {AdminComponent} from "../admin.component";
import {EditGroupComponent} from "../groups/components/edit/edit-group.component";
import {NotesAdminComponent} from "../notes/components/notes-admin.component";
import {GroupsAdminComponent} from "../groups/components/groups-admin.component";

const routes: Routes = [
    {
        path: '',
        component: AdminComponent,
        children: [
            {
                path: 'group',
                component: GroupsAdminComponent,
                children: [
                    {
                        path: ':id/edit',
                        component: EditGroupComponent
                    }
                ]
            },
            {
                path: 'notes',
                component: NotesAdminComponent,
            },
        ]
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class AdminRoutingModule { }
