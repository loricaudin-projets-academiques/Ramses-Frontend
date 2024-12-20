import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NotesService } from './services/notes.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [NotesService]
})
export class AppComponent implements OnInit {
  title = 'erp-temp';
  teacherId: number = 3;

  constructor(private notesService: NotesService, private http: HttpClient) {}

  ngOnInit(): void {
    this.checkAuthentication();
  }

  checkAuthentication(): void {
    this.http.get('https://cas.univ-lyon1.fr/cas/login?service=http://localhost:3000/auth/login?redirectUrl=%2Fnotes%2Fteacher%2F3', { responseType: 'json' })
      .subscribe(
        (response: any) => {
          if (response.isAuthenticated) {
            this.fetchNotesOfTeacher();
          } else {
            console.error('User is not authenticated');
          }
        },
        (error) => {
          console.error('Error during authentication:', error);
        }
      );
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
