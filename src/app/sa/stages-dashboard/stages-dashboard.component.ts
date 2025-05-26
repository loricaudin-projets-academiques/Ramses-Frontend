import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { User } from '../../features/users/models/user';
import { AccessService } from 'app/features/users/services/access.service';
import { AccessEnum } from 'app/features/users/models/access.enum';

@Component({
  selector: 'app-stages-dashboard',
  standalone: true,
  imports: [RouterLink, RouterOutlet, CommonModule],
  templateUrl: './stages-dashboard.component.html',
  styleUrls: ['./stages-dashboard.component.css']
})
export class StagesDashboardComponent {
  AccessEnum = AccessEnum;
  @Input() currentUser: User | null = null;
  constructor(
    public accessService: AccessService
  ) { }
}
