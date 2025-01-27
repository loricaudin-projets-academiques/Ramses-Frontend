import { Injectable } from '@angular/core';
import {Role} from "../../features/users/models/role";
import {UserService} from "../../features/users/services/user.service";
import {Router} from "@angular/router";
import {User} from "../../features/users/models/user";

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(
    private userService: UserService,
    private router: Router,
  ) { }


  checkPermissions(user:User | null): void {
    if (!user || user.role != Role.ADMIN) {
      this.router.navigate(['/']);
    }
  }
}
