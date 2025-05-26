import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { UserService } from "../../features/users/services/user.service";
import {filter} from "rxjs";
import { AccessService } from 'app/features/users/services/access.service';

export const notesGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const accessService = inject(AccessService);
  const router = inject(Router);

  return userService.currentUser$.pipe(
    take(3),
    filter(user => user !== null && user !== undefined),
    map(user => {
      //Elève
      accessService.checkPermission(user.id, '').subscribe(hasAccess => {
        if (hasAccess) {
          return true;
        } else {
          return router.createUrlTree(['/']);
        }
      })
      

    })
  );
};
