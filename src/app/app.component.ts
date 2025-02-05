import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotesService } from './services/notes.service';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { User } from './models/user';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [NotesService]
})
export class AppComponent implements OnInit {
  title = 'erp-temp';
  currentUser: User | undefined;

  constructor(
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    // Récupération de l'utilisateur courant
    this.currentUser = this.userService.getCurrentUser();

    // Si pas d'utilisateur courant, on tente un login
    if (!this.currentUser) {
      this.authService.login().subscribe(loggedInUser => {
        this.currentUser = loggedInUser;
      });
    }
  }
}