import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotesService } from './services/notes.service';
import {AuthService} from "./services/auth.service";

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

  constructor(private notesService: NotesService, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.login();
  }

  login(): void {
    this.authService.login()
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
