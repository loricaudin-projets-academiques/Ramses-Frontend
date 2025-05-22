import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from "@angular/forms";
import { AuthService } from "../../../core/services/auth.service";
import { User } from "../../../features/users/models/user";
import { NgIf, TitleCasePipe } from "@angular/common";
import { Role } from "../../../features/users/models/role";
import { RouterLink } from "@angular/router";
import { NotifierComponent } from '../../../features/notes/components/notifier/notifier.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TitleCasePipe,
    RouterLink,
    NotifierComponent,
    NgIf
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  srcLogo = 'icon/logo.png';
  menuOpen = false;

  @Input() currentUser: User | null = null;
  protected readonly Role = Role;
  constructor(
    private authService: AuthService,
  ) { }

  logout(): void {
    this.authService.logout();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
