import { Component } from '@angular/core';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-page-access-denied',
  standalone: true,
  imports: [],
  templateUrl: './page-access-denied.component.html',
  styleUrl: './page-access-denied.component.css'
})
export class PageAccessDeniedComponent {
  constructor(
    private authService: AuthService,
  ) { }

  logout(): void {
    this.authService.logout();
  }
}
