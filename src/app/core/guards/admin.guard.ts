import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from '../../features/users/services/user.service';
import { firstValueFrom } from 'rxjs';
import { AccessService } from '../../features/users/services/access.service';
import { AccessEnum } from 'app/features/users/models/access.enum';

export const adminGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);
  const accessService = inject(AccessService);

  const currentUser = userService.getCurrentUser();
  return firstValueFrom(
    accessService.checkPermission(
      currentUser ? currentUser.id : '',
      AccessEnum.default
    )
  ).then((res) => {
    return res;
  });
};
