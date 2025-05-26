import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { UserService } from "../../features/users/services/user.service";
import { Role } from "../../features/users/models/role";
import {filter, firstValueFrom} from "rxjs";
import { AccessService } from '../../features/users/services/access.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);
  const accessService = inject(AccessService)

  const currentUser = userService.getCurrentUser()
  return firstValueFrom(accessService.checkPermission(currentUser ? currentUser.id : '', '')).then((res)=>{
    return res
  })
};
