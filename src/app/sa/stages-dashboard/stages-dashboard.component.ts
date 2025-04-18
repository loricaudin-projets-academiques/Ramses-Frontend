import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { User } from '../../features/users/models/user';
import { Role } from '../../features/users/models/role';

@Component({
  selector: 'app-stages-dashboard',
  standalone: true,
  imports: [RouterLink, RouterOutlet, CommonModule],
  templateUrl: './stages-dashboard.component.html',
  styleUrls: ['./stages-dashboard.component.css']
})
export class StagesDashboardComponent {
  @Input() currentUser: User | null = null;
  protected readonly Role = Role;
}
