import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Role } from 'app/features/users/models/role';
import { User } from 'app/features/users/models/user';
import { UserService } from 'app/features/users/services/user.service';
import { UserService } from 'app/features/users/services/user.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  public user: User | null = this.userService.getCurrentUser();
  public isTeacher = computed(() => {
    return this.user != null && this.user.role == Role.TEACHER;
  });

  constructor(private userService: UserService) {}
}
