import {Component, inject} from '@angular/core';
import {UserService} from "../features/users/services/user.service";
import {UserAdminService} from "./users/services/user-admin.service";
import {NoteService} from "../features/notes/services/note.service";
import {NoteAdminService} from "./notes/services/note-admin.service";
import {GroupAdminService} from "./groups/services/group-admin.service";
import {AuthService} from "../core/services/auth.service";
import {AdminService} from "./admin.service";
import {ActivatedRoute, Router} from "@angular/router";
import {AbstractComponent} from "../shared/components/common-component/abstract/abstract.component";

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
    protected noteAdminService = inject(NoteAdminService);
    protected groupAdminService = inject(GroupAdminService);
    protected authService = inject(AuthService);
    protected adminService = inject(AdminService);
    protected router = inject(Router);
    protected activatedRoute = inject(ActivatedRoute);



    constructor(
    ) {
      super();
    }
}
