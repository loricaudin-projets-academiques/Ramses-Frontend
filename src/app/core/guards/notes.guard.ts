import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, switchMap, take, filter } from 'rxjs/operators';
import { UserService } from '../../features/users/services/user.service';
import { AccessService } from 'app/features/users/services/access.service';
import { AccessEnum } from 'app/features/users/models/access.enum';

export const notesGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const accessService = inject(AccessService);
  const router = inject(Router);

  return userService.currentUser$.pipe(
    take(1), // Une seule valeur suffit généralement
    filter((user) => user !== null && user !== undefined),
    switchMap((user) =>
      accessService.checkPermission(user.id, AccessEnum.default).pipe(
        map((hasAccess) => {
          if (hasAccess) {
            return true;
          } else {
            return router.createUrlTree(['/']); // Redirection si pas d'accès
          }
        })
      )
    )
  );
};
