import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { RoleService } from 'app/features/users/services/roles.service';

@Component({
  selector: 'app-left-menu',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterModule],
  templateUrl: './left-menu.component.html',
  styleUrl: './left-menu.component.css'
})
export class LeftMenuComponent {

  constructor(
    private roleService: RoleService,
  ){}

}
