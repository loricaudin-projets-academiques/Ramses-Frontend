import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from 'app/features/users/services/user.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  constructor(public userservice: UserService) {}
}
