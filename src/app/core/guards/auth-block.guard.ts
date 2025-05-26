import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { UserService } from "../../features/users/services/user.service";
import { filter } from "rxjs";

export const AuthBlockGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);

  return userService.currentUser$.pipe(
    take(3),
    filter(user => user !== null && user !== undefined),
    map(user => {
      if (user) {
        return true;
      } else {
        return router.createUrlTree(['/']);
      }
    })
  );
};
