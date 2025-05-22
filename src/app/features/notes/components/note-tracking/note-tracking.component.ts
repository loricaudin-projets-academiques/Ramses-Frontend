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
  filterModule = 'all';
  modules: { id: string, name: string }[] = [];
  // Make Math available in the template
  Math = Math;

  constructor(
    private noteService: NoteService,
    private userService: UserService,
  ) {
    super();
    this.titlePage = '<i class="fa-solid fa-clock-rotate-left"></i> Suivi des rendus';
  }

  // Get statistics about the notes
  getStats() {
    const total = this.notes.length;
    const deposited = this.notes.filter(note => note.isDeposited).length;
    const pending = total - deposited;
    const overdue = this.notes.filter(note => this.isOverdue(note)).length;
    const dueToday = this.notes.filter(note => this.isDueToday(note)).length;
    const upcoming = pending - overdue - dueToday;

    return {
      total,
      deposited,
      pending,
      overdue,
      dueToday,
      upcoming
    };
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

      // Set a different title for students
      if (this.isStudent) {
        this.titlePage = '<i class="fa-solid fa-clock-rotate-left"></i> Suivi des délais de rendu des notes';
      }

      if (this.isStudent) {
        // For students, get their notes
        this.noteService.getStudentNotes().subscribe({
          next: (notes) => {
            this.notes = this.sortNotesByDate(notes);
            this.extractModules();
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
            this.extractModules();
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

  // Extract unique modules from notes
  extractModules(): void {
    const moduleMap = new Map<string, string>();

    this.notes.forEach(note => {
      if (!moduleMap.has(note.subject.id.toString())) {
        moduleMap.set(note.subject.id.toString(), note.subject.label);
      }
    });

    this.modules = [
      { id: 'all', name: 'Tous les modules' },
      ...Array.from(moduleMap.entries()).map(([id, name]) => ({ id, name }))
    ];
  }

  // Apply filter based on current filterStatus and filterModule
  applyFilter(): void {
    // First filter by status
    let statusFiltered: Note[] = [];
    switch (this.filterStatus) {
      case 'deposited':
        statusFiltered = this.notes.filter(note => note.isDeposited);
        break;
      case 'pending':
        statusFiltered = this.notes.filter(note => !note.isDeposited);
        break;
      case 'all':
      default:
        statusFiltered = [...this.notes];
        break;
    }

    // Then filter by module
    if (this.filterModule === 'all') {
      this.filteredNotes = statusFiltered;
    } else {
      this.filteredNotes = statusFiltered.filter(note =>
        note.subject.id.toString() === this.filterModule
      );
    }
  }

  // Change filter status and apply filter
  setFilter(status: 'all' | 'deposited' | 'pending'): void {
    this.filterStatus = status;
    this.applyFilter();
  }

  // Change module filter and apply filter
  setModuleFilter(moduleId: string): void {
    this.filterModule = moduleId;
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

  // Calculate remaining days before the deposit date
  getRemainingDays(note: Note): number {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);

    // If already deposited or past the deposit date, return 0
    if (note.isDeposited || depositDate < today) {
      return 0;
    }

    // Calculate difference in days
    const diffTime = depositDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Get a human-readable string for the remaining time
  getRemainingTimeText(note: Note): string {
    if (note.isDeposited) {
      return 'Notes déjà rendues';
    }

    const remainingDays = this.getRemainingDays(note);

    if (remainingDays < 0) {
      const overdueDays = Math.abs(remainingDays);
      return `En retard de ${overdueDays} jour${overdueDays > 1 ? 's' : ''}`;
    } else if (remainingDays === 0) {
      return 'À rendre aujourd\'hui';
    } else if (remainingDays === 1) {
      return 'À rendre demain';
    } else {
      return `À rendre dans ${remainingDays} jours`;
    }
  }

  // Get days late for a note
  getDaysLate(note: Note): number {
    if (note.isDeposited) return 0;

    const today = new Date();
    const depositDate = new Date(note.depositDateTime);

    if (depositDate > today) return 0;

    const diffTime = today.getTime() - depositDate.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  onModuleFilterChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const selectedModuleId = selectElement.value;
    this.setModuleFilter(selectedModuleId);
  }

  // Calculate the progress bar width with a maximum of 100%
  getProgressBarWidth(note: Note): number {
    if (note.isDeposited || this.getRemainingDays(note) <= 0) {
      return 100; // Full width for deposited or overdue notes
    }

    // Calculate width as a percentage of 14 days, with a maximum of 100%
    return Math.min((this.getRemainingDays(note) / 14) * 100, 100);
  }
}
