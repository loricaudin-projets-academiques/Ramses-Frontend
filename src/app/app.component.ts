import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotesService } from './services/notes.service';
import {AuthService} from "./services/auth.service";
import {UserService} from "./services/user.service";
import {User} from "./models/user";
import {HeaderComponent} from "./header/header.component";
import { FooterComponent } from "./shared/components/footer/footer.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FooterComponent, FormsModule, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [NotesService]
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
