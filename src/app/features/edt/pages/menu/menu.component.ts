import { Component, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccessEnum } from 'app/features/users/models/access.enum';
import { User } from 'app/features/users/models/user';
import { AccessService } from 'app/features/users/services/access.service';
import { UserService } from 'app/features/users/services/user.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent implements OnInit {
  public user: User | null = this.userService.getCurrentUser();
  public isTeacher: boolean = false;

  constructor(
    private userService: UserService,
    private accessService: AccessService
  ) {}

  ngOnInit(): void {
    if (this.user) {
      this.accessService
        .checkPermission(this.user.id, AccessEnum.default)
        .subscribe({
          next: (value: boolean) => {
            this.isTeacher = value;
          },
        });
    }
  }
}
