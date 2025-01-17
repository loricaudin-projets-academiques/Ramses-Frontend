import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {AuthService} from "./core/services/auth.service";
import {UserService} from "./features/users/services/user.service";
import {User} from "./features/users/models/user";
import {HeaderComponent} from "./shared/components/header/header.component";
import {FooterComponent} from "./shared/components/footer/footer.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: []
})
export class AppComponent implements OnInit {
  title = 'erp-temp';
  currentUser:User | undefined

  constructor(private authService: AuthService, private userService: UserService) {}

  ngOnInit(): void {
    this.currentUser = this.userService.getCurrentUser();
    if (!this.currentUser) {
      this.authService.login().subscribe(loggedInUser => {
          this.currentUser = loggedInUser;
      });
    }
  }
}
