import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { UserService } from "../../features/users/services/user.service";
import { Role } from "../../features/users/models/role";
import {filter} from "rxjs";

export const adminGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);
  const accessService = inject(AccessService)

  return userService.currentUser$.pipe(
    take(3),
    filter(user => user !== null && user !== undefined),
    map(user => {
      /* Admin */
      if (currentUser && this.accessService.checkPermission(this.currentUser.id, '') | async) {
        return true;
      } else {
        return router.createUrlTree(['/']);
      }

    })
  );
};
