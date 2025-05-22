import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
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

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
    ).subscribe(user => {
      this.isStudent = user.role === "STUDENT";
      this.isTeacher = user.role === "TEACHER";
      this.isStaff = user.role === "STAFF";
      this.isAdmin = user.role === "ADMIN";
    });
  }
}
