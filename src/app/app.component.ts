import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet} from '@angular/router';
import { FormsModule } from '@angular/forms';
import {AuthService} from "@core/services/auth.service";
import {UserService} from "./features/users/services/user.service";
import {HeaderComponent} from "@shared/components/header/header.component";
import {FooterComponent} from "@shared/components/footer/footer.component";
import {User} from "./features/users/models/user";
import {AsyncPipe, Location} from "@angular/common";
import { Observable} from "rxjs";
import {LoadingComponent} from "@shared/components/loading/loading.component";
import {BackgroundAnimationComponent} from "@shared/background-animation/background-animation.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, HeaderComponent, FooterComponent, AsyncPipe, LoadingComponent, BackgroundAnimationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: []
})
export class AppComponent implements OnInit {
  currentUser$: Observable<User | null>;
  loading = false
  constructor(
    private authService: AuthService,
    private userService: UserService,
    private location: Location,
    private router: Router
  ) {
    this.currentUser$ = this.userService.currentUser$;
  }

  ngOnInit(): void {
    this.loading = true;
    this.authService.checkTicket().subscribe({
      next: (loggedInUser) => {
        this.userService.setCurrentUser(loggedInUser);
        const url = new URL(window.location.href);
        url.searchParams.delete('ticket');

        if(window.location.href.includes("access-denied") || window.location.href.includes("internal-server-error")) {
          this.router.navigateByUrl("/");
        }
        
        this.location.replaceState(url.pathname + url.search);
        this.loading = false;
      },
      error: (error: Error) => {
        console.log("Erreur rencontrée : " + error.message);
        if (error.message.includes("403")) {
          this.userService.setCurrentUser(null);
          const url = new URL(window.location.href);
          url.searchParams.delete('ticket');
          this.router.navigateByUrl("access-denied");
          this.loading = false;
        } else {
          this.userService.setCurrentUser(null);
          const url = new URL(window.location.href);
          url.searchParams.delete('ticket');
          this.router.navigateByUrl("internal-server-error");
          this.loading = false;
        }
        
      }
    });
  }
}
