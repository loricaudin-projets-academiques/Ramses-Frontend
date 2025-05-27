import { Component, Input, OnInit, SimpleChanges, OnChanges } from '@angular/core';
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
import { Observable } from 'rxjs';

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
export class HeaderComponent implements OnInit, OnChanges {
  srcLogo = 'icon/logo.png';
  menuOpen = false;
  hasAccess = false;
  currentRole: Role | null = null;
  AccessEnum = AccessEnum;
  hasAccessAdmin: Observable<boolean> | undefined;
  hasAccessStageAlternance: Observable<boolean> | undefined;
  hasAccessPlanning: Observable<boolean> | undefined;
  hasAccessNotes: Observable<boolean> | undefined;
  hasAccessRGPD: Observable<boolean> | undefined;
  hasAccessEdt: Observable<boolean> | undefined;
  hasAccessValidate: Observable<boolean> | undefined;
  hasAccessValidateAdmin: Observable<boolean> | undefined;
  hasAccessRessource: Observable<boolean> | undefined;
  hasAccessAbsence: Observable<boolean> | undefined;

  @Input() currentUser: User | null = null;
  constructor(
    private authService: AuthService,
    private accessService: AccessService,
    private roleService: RoleService
  ) {}

  ngOnInit() {
    this.initUserPermissions();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['currentUser'] && this.currentUser) {
      this.initUserPermissions();
    }
  }

  initUserPermissions() {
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

      this.hasAccessAdmin = this.accessService.checkPermission(this.currentUser.id, AccessEnum.admin);
      this.hasAccessStageAlternance = this.accessService.checkPermission(this.currentUser.id, AccessEnum.stage_alternance);
      this.hasAccessPlanning = this.accessService.checkPermission(this.currentUser.id, AccessEnum.planning);
      this.hasAccessNotes = this.accessService.checkPermission(this.currentUser.id, AccessEnum.notes);
      this.hasAccessRGPD = this.accessService.checkPermission(this.currentUser.id, AccessEnum.RGPD);
      this.hasAccessEdt = this.accessService.checkPermission(this.currentUser.id, AccessEnum.edt);
      this.hasAccessValidate = this.accessService.checkPermission(this.currentUser.id, AccessEnum.validate);
      this.hasAccessValidateAdmin = this.accessService.checkPermission(this.currentUser.id, AccessEnum.validate_admin);
      this.hasAccessRessource = this.accessService.checkPermission(this.currentUser.id, AccessEnum.ressource);
      this.hasAccessAbsence = this.accessService.checkPermission(this.currentUser.id, AccessEnum.absence);
    }
  }

  logout(): void {
    this.authService.logout();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
