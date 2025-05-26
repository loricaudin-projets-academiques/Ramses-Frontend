import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../../users/services/user.service';
import { RoleService } from '../../../users/services/roles.service';
import { filter, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    CommonModule,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  isStudent = false;
  isTeacher = false;
  isStaff = false;
  isAdmin = false;

  constructor(private userService: UserService, private roleService: RoleService) {}

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
      switchMap(user => this.roleService.getAllRolesByUserId(user.id))
    ).subscribe(roles => {
      this.isStudent = roles.some(role => role.name === "Elève");
      this.isTeacher = roles.some(role => role.name === "Professeur");
      this.isStaff = roles.some(role => role.name === "Staff");
      this.isAdmin = roles.some(role => role.name === "Admin");
    });
  }
}
