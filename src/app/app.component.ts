import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotesService } from './services/notes.service';
import {AuthService} from "./services/auth.service";
import {UserService} from "./services/user.service";
import {User} from "./models/user";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [NotesService]
})
export class AppComponent implements OnInit {
  title = 'erp-temp';
  teacherId: number = 1;
  currentUser:User | undefined

  constructor(private notesService: NotesService, private userService: UserService, private authService: AuthService) {}

  ngOnInit(): void {
    this.userService.getUserBySession().subscribe(user => {
      if (!user) {
        const login = this.authService.login()
        if (login) {
          login.subscribe(user => {
            this.currentUser = user
            console.log(this.currentUser)
          });
        }

      } else {
        this.currentUser = user
        console.log(this.currentUser)
      }
    })
  }

  login(): void {
    const login = this.authService.login()
    if (login) {
      login.subscribe(user => {
        this.currentUser = user
      });
    }
  }
  logout(): void {
    this.authService.logout()
  }

  fetchNotesOfTeacher(): void {
    this.notesService.getNotesOfTeacher(this.teacherId).subscribe(
      (data) => {
        console.log(data);
      },
      (error) => {
        console.error('Error fetching notes:', error);
      }
    );
  }
}
