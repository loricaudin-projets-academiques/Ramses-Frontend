import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { FormNoteComponent } from '../form/form-note.component';
import { User } from '../../../users/models/user';
import { filter } from 'rxjs';
import { UserService } from '../../../users/services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-note-add',
  standalone: true,
  imports: [
    FormNoteComponent,
    CommonModule,
  ],
  templateUrl: './note-add.component.html',
  styleUrl: './note-add.component.css',
})
export class NoteAddComponent implements OnInit {
  user!: User;
  loading = false;
  errorMessage?: string;
  softErrorMessage?: string;
  softLoading = false;
  successMessage?: string;

  constructor(
    private router: Router,
    private noteService: NoteService,
    private userService: UserService,
  ) {}

  goBack() {
    this.router.navigate(['/notes']);
  }

  saveNote() {
    const btn = document.getElementById('notesubmit');
    if (btn) {
      btn.click();
    }
  }

  onChangeSoftErrorMessage(message: string | undefined) {
    this.softErrorMessage = message;
  }

  onChangeSuccessMessage(message: string | undefined) {
    this.successMessage = message;
  }

  onChangeSoftLoading(loading: boolean) {
    this.softLoading = loading;
  }

  onCreateNote(note: Note) {
    this.successMessage = `Note ${note.subject.label} (groupe: ${note.group.name} | professeur: ${note.assignedTeacher.casId}) créée avec succès.`;
    setTimeout(() => {
      this.router.navigate(['/notes']);
    }, 1500);
  }

  ngOnInit() {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
    ).subscribe(user => {
      this.loading = false;
      this.user = user;
    });
  }
}
