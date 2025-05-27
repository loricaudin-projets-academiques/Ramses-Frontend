// src/app/features/notes/components/student-notes/student-notes.component.ts
import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import {CommonModule, DatePipe} from '@angular/common';
import { CommonComponentComponent } from '@shared/components/common-component/common-component.component';

@Component({
  selector: 'app-student-notes',
  standalone: true,
  imports: [CommonComponentComponent, DatePipe, CommonModule],
  templateUrl: 'student-notes.component.html',
  styleUrl: 'student-notes.component.css'
})
export class StudentNotesComponent extends AbstractComponent implements OnInit {
  notes: Note[] = [];

  constructor(private noteService: NoteService) {
    super();
    this.titlePage = '<i class="fa-solid fa-book"></i> Mes Notes';
  }

  ngOnInit(): void {
    this.loading = true;
    this.noteService.getStudentNotes().subscribe({
      next: (notes) => {
        this.notes = notes;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.error.message;
        this.loading = false;
      }
    });
  }
}
