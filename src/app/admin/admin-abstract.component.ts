import {Component, inject} from '@angular/core';
import {MenuItem} from "../shared/models/menu-item";
import {UserService} from "../features/users/services/user.service";
import {UserAdminService} from "./users/services/user-admin.service";
import {NoteService} from "../features/notes/services/note.service";
import {SecondRoleAdminService} from "./second-role/services/second-role-admin.service";
import {NoteAdminService} from "./notes/services/note-admin.service";
import {GroupAdminService} from "./groups/services/group-admin.service";
import {AuthService} from "../core/services/auth.service";
import {AdminService} from "./admin.service";
import {ActivatedRoute, Router} from "@angular/router";
import {AbstractComponent} from "../shared/components/common-component/abstract/abstract.component";
import {SecondRole} from "../features/second-role/models/second-role";

@Component({
  selector: 'app-groups-admin-abstract',
  standalone: true,
  template: ``,
  imports: []
})
export class AdminAbstractComponent extends AbstractComponent{
    protected userService = inject(UserService);
    protected userAdminService = inject(UserAdminService);
    protected noteService = inject(NoteService);
    protected secondRoleService = inject(SecondRoleAdminService);
    protected noteAdminService = inject(NoteAdminService);
    protected groupAdminService = inject(GroupAdminService);
    protected authService = inject(AuthService);
    protected adminService = inject(AdminService);
    protected router = inject(Router);
    protected activatedRoute = inject(ActivatedRoute);
    protected secondRoleAdminService = inject(SecondRoleAdminService);



    constructor(
    ) {
      super();
    }
}
