import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from 'app/features/users/models/user';
import { UserService } from 'app/features/users/services/user.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  public user: User | null = this.userservice.getCurrentUser();
  public isTeacher = computed(() => {
    if (!this.user) {
      return false;
    }
    return this.user.role.find((role) => role.name == 'Professeur')
      ? true
      : false;
  });
  public isAdmin = computed(() => {
    if (!this.user) {
      return false;
    }
    return this.user.role.find((role) => role.name == 'ADMIN') ? true : false;
  });

  constructor(private userservice: UserService) {}
}
