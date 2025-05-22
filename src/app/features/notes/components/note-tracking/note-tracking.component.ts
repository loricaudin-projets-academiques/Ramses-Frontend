import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { CommonModule, DatePipe } from '@angular/common';
import { UserService } from '../../../users/services/user.service';
import { User } from '../../../users/models/user';
import { filter } from 'rxjs';
import { CommonComponentComponent } from '@shared/components/common-component/common-component.component';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';

@Component({
  selector: 'app-note-tracking',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    CommonComponentComponent
  ],
  templateUrl: './note-tracking.component.html',
  styleUrl: './note-tracking.component.css',
})
export class NoteTrackingComponent extends AbstractComponent implements OnInit {
  notes: Note[] = [];
  filteredNotes: Note[] = [];
  user?: User;
  isStudent = false;
  filterStatus: 'all' | 'deposited' | 'pending' = 'all';

  constructor(
    private noteService: NoteService,
    private userService: UserService,
  ) {
    super();
    this.titlePage = '<i class="fa-solid fa-clock-rotate-left"></i> Suivi des rendus';
  }

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
    ).subscribe(user => {
      this.loading = true;
      this.errorMessage = undefined;
      this.user = user;

      // Check if the user is a student
      this.isStudent = user.role === "STUDENT";

      if (this.isStudent) {
        // For students, get their notes
        this.noteService.getStudentNotes().subscribe({
          next: (notes) => {
            this.notes = this.sortNotesByDate(notes);
            this.applyFilter();
            this.loading = false;
          },
          error: (error) => {
            this.notes = [];
            this.loading = false;
            this.errorMessage = error.error.message;
          }
        });
      } else {
        // For teachers, get their notes
        this.noteService.getNotesOfTeacher(null).subscribe({
          next: (notes) => {
            this.notes = this.sortNotesByDate(notes);
            this.applyFilter();
            this.loading = false;
          },
          error: (error) => {
            this.notes = [];
            this.loading = false;
            this.errorMessage = error.error.message;
          }
        });
      }
    });
  }

  // Sort notes by depositDateTime in ascending order (closest first)
  sortNotesByDate(notes: Note[]): Note[] {
    return [...notes].sort((a, b) => {
      const dateA = new Date(a.depositDateTime);
      const dateB = new Date(b.depositDateTime);
      return dateA.getTime() - dateB.getTime();
    });
  }

  // Apply filter based on current filterStatus
  applyFilter(): void {
    switch (this.filterStatus) {
      case 'deposited':
        this.filteredNotes = this.notes.filter(note => note.isDeposited);
        break;
      case 'pending':
        this.filteredNotes = this.notes.filter(note => !note.isDeposited);
        break;
      case 'all':
      default:
        this.filteredNotes = [...this.notes];
        break;
    }
  }

  // Change filter status and apply filter
  setFilter(status: 'all' | 'deposited' | 'pending'): void {
    this.filterStatus = status;
    this.applyFilter();
  }

  // Check if a note is upcoming (deposit date is in the future)
  isUpcoming(note: Note): boolean {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);
    return depositDate > today;
  }

  // Check if a note is due today
  isDueToday(note: Note): boolean {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);
    return (
      depositDate.getDate() === today.getDate() &&
      depositDate.getMonth() === today.getMonth() &&
      depositDate.getFullYear() === today.getFullYear()
    );
  }

  // Check if a note is overdue (deposit date is in the past and not deposited)
  isOverdue(note: Note): boolean {
    if (note.isDeposited) return false;

    const today = new Date();
    const depositDate = new Date(note.depositDateTime);
    return depositDate < today;
  }
}
