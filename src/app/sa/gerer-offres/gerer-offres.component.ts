import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { User } from '../../features/users/models/user';

@Component({
  selector: 'app-gerer-offres',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './gerer-offres.component.html',
  styleUrls: ['./gerer-offres.component.css']
})
export class GererOffresComponent {
  @Input() currentUser: User | null = null;
}
