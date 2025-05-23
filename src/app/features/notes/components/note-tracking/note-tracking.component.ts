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

  // Sorting options
  sortOptions = [
    { id: 'closest', name: 'Date de dépôt (plus proche d\'abord)' },
    { id: 'furthest', name: 'Date de dépôt (plus éloignée d\'abord)' },
    { id: 'test-date-asc', name: 'Date du test (croissant)' },
    { id: 'test-date-desc', name: 'Date du test (décroissant)' },
    { id: 'module-asc', name: 'Module (A-Z)' },
    { id: 'module-desc', name: 'Module (Z-A)' }
  ];
  currentSort = 'closest';

  // Search functionality
  searchTerm = '';

  // View options
  viewOptions = [
    { id: 'timeline', name: 'Timeline', icon: 'fa-stream' },
    { id: 'table', name: 'Tableau', icon: 'fa-table' }
  ];
  currentView = 'timeline';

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

  // Sort notes based on the current sort option
  sortNotesByDate(notes: Note[]): Note[] {
    return [...notes].sort((a, b) => {
      switch (this.currentSort) {
        case 'closest':
          // Sort by deposit date (closest first)
          const dateA1 = new Date(a.depositDateTime);
          const dateB1 = new Date(b.depositDateTime);
          return dateA1.getTime() - dateB1.getTime();

        case 'furthest':
          // Sort by deposit date (furthest first)
          const dateA2 = new Date(a.depositDateTime);
          const dateB2 = new Date(b.depositDateTime);
          return dateB2.getTime() - dateA2.getTime();

        case 'test-date-asc':
          // Sort by test date (ascending)
          const testDateA1 = new Date(a.testDateTime);
          const testDateB1 = new Date(b.testDateTime);
          return testDateA1.getTime() - testDateB1.getTime();

        case 'test-date-desc':
          // Sort by test date (descending)
          const testDateA2 = new Date(a.testDateTime);
          const testDateB2 = new Date(b.testDateTime);
          return testDateB2.getTime() - testDateA2.getTime();

        case 'module-asc':
          // Sort by module name (A-Z)
          return a.subject.label.localeCompare(b.subject.label);

        case 'module-desc':
          // Sort by module name (Z-A)
          return b.subject.label.localeCompare(a.subject.label);

        default:
          // Default to closest first
          const dateA3 = new Date(a.depositDateTime);
          const dateB3 = new Date(b.depositDateTime);
          return dateA3.getTime() - dateB3.getTime();
      }
    });
  }

  onSortChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      this.setSort(target.value);
    }
  }

  // Change the current sort option and re-sort the notes
  setSort(sortId: string): void {
    this.currentSort = sortId;
    this.notes = this.sortNotesByDate(this.notes);
    this.applyFilter();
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

  // Apply filter based on current filterStatus, filterModule, and searchTerm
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
    let moduleFiltered: Note[] = [];
    if (this.filterModule === 'all') {
      moduleFiltered = statusFiltered;
    } else {
      moduleFiltered = statusFiltered.filter(note =>
        note.subject.id.toString() === this.filterModule
      );
    }

    // Finally, filter by search term if it exists
    if (this.searchTerm.trim() !== '') {
      const searchTermLower = this.searchTerm.toLowerCase().trim();
      this.filteredNotes = moduleFiltered.filter(note =>
        note.subject.label.toLowerCase().includes(searchTermLower) ||
        note.group.name.toLowerCase().includes(searchTermLower) ||
        note.assignedTeacher.firstName.toLowerCase().includes(searchTermLower) ||
        note.assignedTeacher.lastName.toLowerCase().includes(searchTermLower) ||
        (note.description && note.description.toLowerCase().includes(searchTermLower))
      );
    } else {
      this.filteredNotes = moduleFiltered;
    }
  }

  // Handle search input changes
  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
    this.applyFilter();
  }

  // Change the current view
  setView(viewId: string): void {
    this.currentView = viewId;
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
