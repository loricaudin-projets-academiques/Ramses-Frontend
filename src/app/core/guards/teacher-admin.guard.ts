import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { UserService } from "../../features/users/services/user.service";
import { RoleService } from "../../features/users/services/roles.service";
import { Role } from "../../features/users/models/role";
import { filter, switchMap } from "rxjs";

export const teacherAdminGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const roleService = inject(RoleService);
  const router = inject(Router);

  return userService.currentUser$.pipe(
    take(3),
    filter(user => user !== null && user !== undefined),
    switchMap(user => roleService.getAllRolesByUserId(user.id)),
    map(roles => {
      if (roles.some(role => role.name === "Professeur" || role.name === "Admin")) {
        return true;
      } else {
        return router.createUrlTree(['/']);
      }
    })
  );
};
