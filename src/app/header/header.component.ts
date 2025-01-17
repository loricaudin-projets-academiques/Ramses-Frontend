import {Component, Input} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import { AuthService} from "../services/auth.service";
import {User} from "../models/user";
import {TitleCasePipe} from "@angular/common";
import {Role} from "../models/role";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TitleCasePipe,
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() currentUser?: User;
  isDropdownOpen = false;
  protected readonly Role = Role;
  constructor(
    private authService: AuthService
  ) {}

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  logout(): void {
    this.authService.logout();
  }

}
