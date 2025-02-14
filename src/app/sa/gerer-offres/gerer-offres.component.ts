import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BackgroundAnimationComponent } from '@shared/background-animation/background-animation.component';
import { User } from '../../features/users/models/user';
import { Role } from '../../features/users/models/role';

@Component({
  selector: 'app-gerer-offres',
  standalone: true,
  imports: [CommonModule, BackgroundAnimationComponent, RouterLink, RouterOutlet],
  templateUrl: './gerer-offres.component.html',
  styleUrls: ['./gerer-offres.component.css']
})
export class GererOffresComponent {
  @Input() currentUser: User | null = null;
  protected readonly Role = Role;
}
