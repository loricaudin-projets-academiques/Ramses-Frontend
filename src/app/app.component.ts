import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from './core/services/auth.service';
import { UserService } from './features/users/services/user.service';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NotifierComponent } from './features/notes/components/notifier/notifier.component';
import { User } from './features/users/models/user';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, HeaderComponent, FooterComponent, NotifierComponent, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: []
})
export class AppComponent implements OnInit {
  currentUser$: Observable<User | null>;
  constructor(
    private authService: AuthService,
    private userService: UserService,
    private router: Router,
  ) {
    this.currentUser$ = this.userService.currentUser$;
  }

  ngOnInit(): void {
    this.authService.checkTicket().subscribe(loggedInUser => {
      this.userService.setCurrentUser(loggedInUser);
    });
  }
}
