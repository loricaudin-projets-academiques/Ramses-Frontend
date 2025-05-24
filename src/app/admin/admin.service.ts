import { Injectable } from '@angular/core';
import {Role} from "../features/users/models/role";
import {Router} from "@angular/router";
import {User} from "../features/users/models/user";
import {Option} from "../shared/components/common-form/models/option";
import {GroupAdminService} from "./groups/services/group-admin.service";
import {SecondRoleAdminService} from "./second-role/services/second-role-admin.service";
import {Semester} from "../features/groups/models/semester";
import { AccessService } from 'app/features/users/services/access.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(
    private router: Router,
    private groupAdminService: GroupAdminService,
    private secondRoleAdminService: SecondRoleAdminService,
    private accessService: AccessService
  ) { }




  checkPermissions(user:User | null): void {
    if (user) {
      this.accessService.checkPermission(user.id, "A MODIFIER").subscribe({
        next: (value: boolean) => {
          if (value === true) {
            this.router.navigate(['/']);
          }
        }
      })
    }
  }


  getSemesterOptions() {
    const optionsSemester: Option[] = []
    for (const semester of Object.values(Semester)) {
      optionsSemester.push({
        id: semester,
        name: semester,
      })
    }
    return optionsSemester
  }

  async getGroupOptions(): Promise<Option[]> {
    return this.groupAdminService.getAllGroups().toPromise().then(groups => {
      // @ts-ignore
      return groups.map(group => ({
        id: group.id,
        name: group.name,
      }));
    });
  }

  async getSecondRoleOptions(): Promise<Option[]> {
    return this.secondRoleAdminService.getAllSecondRoles().toPromise().then(secondRoles => {
      // @ts-ignore
      return secondRoles.map(secondRole => ({
        id: secondRole.id,
        name: secondRole.name + " (" + secondRole.mainRole + ")",
      }));
    });
  }

}
