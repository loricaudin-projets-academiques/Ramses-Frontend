import { Component, Input, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { AccessService } from 'app/features/users/services/access.service';
import { User } from '../../../features/users/models/user';
import { AsyncPipe, NgIf, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NotifierComponent } from '../../../features/notes/components/notifier/notifier.component';
import { RoleService } from 'app/features/users/services/roles.service';
import { Role } from 'app/features/users/models/role';
import { AccessEnum } from 'app/features/users/models/access.enum';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TitleCasePipe,
    RouterLink,
    NotifierComponent,
    NgIf,
    AsyncPipe,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  srcLogo = 'icon/logo.png';
  menuOpen = false;
  hasAccess = false;
  currentRole: Role | null = null;
  AccessEnum = AccessEnum;

  @Input() currentUser: User | null = null;
  constructor(
    private authService: AuthService,
    public accessService: AccessService,
    private roleService: RoleService
  ) {}

  ngOnInit() {
    if (this.currentUser) {
      let allRoles: Role[] = [];
      this.roleService
        .getAllRolesByUserId(this.currentUser.id)
        .subscribe((result) => {
          allRoles = result;
        });
      for (const role of allRoles) {
        if (
          role.name === 'Admin' ||
          role.name === 'Professeur' ||
          role.name === 'Elève'
        ) {
          this.currentRole = role;
        }
      }
    }
  }

  logout(): void {
    this.authService.logout();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
