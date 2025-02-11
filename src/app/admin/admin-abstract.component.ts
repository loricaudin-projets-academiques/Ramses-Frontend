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

@Component({
  selector: 'app-groups-admin-abstract',
  standalone: true,
  template: ``,
  imports: []
})
export class AdminAbstractComponent {
    loading: boolean = false;
    softLoading: boolean = false;
    errorMessage: string | undefined;
    softErrorMessage: string | undefined;
    successMessage: string | undefined;
    titlePage: string | undefined;
    menuItems: MenuItem[] = [];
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
    ) {}
    onChangeLoading(loading: boolean) {
      this.loading = loading;
    }
    onChangeErrorMessage(message: string | undefined) {
      this.errorMessage = message;
    }
    onChangeSoftLoading(loading: boolean): void {
      this.softLoading = loading;
    }
    onChangeSoftErrorMessage(message: string | undefined): void {
      this.softErrorMessage = message;
    }
    onChangeSuccessMessage(message: string | undefined): void {
      this.successMessage = message;
    }
    setTitlePage(titlePage: string): void {
      this.titlePage = titlePage;
    }
    setMenuItems(menuItems: MenuItem[]): void {
      this.menuItems = menuItems;
    }
}
