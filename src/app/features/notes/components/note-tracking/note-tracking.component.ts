import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { CommonModule, DatePipe } from '@angular/common';
import { UserService } from '../../../users/services/user.service';
import { RoleService } from '../../../users/services/roles.service';
import { User } from '../../../users/models/user';
import { filter, switchMap } from 'rxjs';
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

  sortOptions = [
    { id: 'closest', name: 'Date de dépôt (plus proche d\'abord)' },
    { id: 'furthest', name: 'Date de dépôt (plus éloignée d\'abord)' },
    { id: 'test-date-asc', name: 'Date du test (croissant)' },
    { id: 'test-date-desc', name: 'Date du test (décroissant)' },
    { id: 'module-asc', name: 'Module (A-Z)' },
    { id: 'module-desc', name: 'Module (Z-A)' }
  ];
  currentSort = 'closest';

  searchTerm = '';

  viewOptions = [
    { id: 'timeline', name: 'Timeline', icon: 'fa-stream' },
    { id: 'table', name: 'Tableau', icon: 'fa-table' }
  ];
  currentView = 'timeline';

  constructor(
    private noteService: NoteService,
    private userService: UserService,
    private roleService: RoleService,
  ) {
    super();
  }

  getStats() {
    const total = this.notes.length;
    const deposited = this.notes.filter(note => note.isDeposited).length;
    const pending = total - deposited;
    const overdue = this.notes.filter(note => this.isOverdue(note)).length;
    const dueThisWeek = this.notes.filter(note => this.isDueThisWeek(note)).length;
    const upcoming = pending - overdue - dueThisWeek;

    return {
      total,
      deposited,
      pending,
      overdue,
      dueThisWeek,
      upcoming
    };
  }

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
      switchMap(user => {
        this.user = user;
        this.loading = true;
        this.errorMessage = undefined;
        return this.roleService.getAllRolesByUserId(user.id);
      })
    ).subscribe(roles => {
      this.isStudent = roles.some(role => role.name === "STUDENT");

      if (this.isStudent) {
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

  sortNotesByDate(notes: Note[]): Note[] {
    return [...notes].sort((a, b) => {
      switch (this.currentSort) {
        case 'closest':
          const dateA1 = new Date(a.depositDateTime);
          const dateB1 = new Date(b.depositDateTime);
          return dateA1.getTime() - dateB1.getTime();

        case 'furthest':
          const dateA2 = new Date(a.depositDateTime);
          const dateB2 = new Date(b.depositDateTime);
          return dateB2.getTime() - dateA2.getTime();

        case 'test-date-asc':
          const testDateA1 = new Date(a.testDateTime);
          const testDateB1 = new Date(b.testDateTime);
          return testDateA1.getTime() - testDateB1.getTime();

        case 'test-date-desc':
          const testDateA2 = new Date(a.testDateTime);
          const testDateB2 = new Date(b.testDateTime);
          return testDateB2.getTime() - testDateA2.getTime();

        case 'module-asc':
          return a.subject.label.localeCompare(b.subject.label);

        case 'module-desc':
          return b.subject.label.localeCompare(a.subject.label);

        default:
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

  setSort(sortId: string): void {
    this.currentSort = sortId;
    this.notes = this.sortNotesByDate(this.notes);
    this.applyFilter();
  }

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

  applyFilter(): void {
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

    let moduleFiltered: Note[] = [];
    if (this.filterModule === 'all') {
      moduleFiltered = statusFiltered;
    } else {
      moduleFiltered = statusFiltered.filter(note =>
        note.subject.id.toString() === this.filterModule
      );
    }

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

  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
    this.applyFilter();
  }

  setView(viewId: string): void {
    this.currentView = viewId;
  }

  setFilter(status: 'all' | 'deposited' | 'pending'): void {
    this.filterStatus = status;
    this.applyFilter();
  }

  setModuleFilter(moduleId: string): void {
    this.filterModule = moduleId;
    this.applyFilter();
  }

  isUpcoming(note: Note): boolean {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);
    return depositDate > today;
  }

  isDueToday(note: Note): boolean {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);
    return (
      depositDate.getDate() === today.getDate() &&
      depositDate.getMonth() === today.getMonth() &&
      depositDate.getFullYear() === today.getFullYear()
    );
  }

  isDueThisWeek(note: Note): boolean {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);

    if (note.isDeposited) return false;

    // Calculate start of week (Monday) - getDay() returns 0 for Sunday, 1 for Monday, etc.
    const startOfWeek = new Date(today);
    const dayOfWeek = today.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // If Sunday (0), go back 6 days, otherwise calculate days until Monday
    startOfWeek.setDate(today.getDate() + mondayOffset);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6); // End of week is Sunday
    endOfWeek.setHours(23, 59, 59, 999);

    // Check if the note is due this week, including weekend days
    if (depositDate >= startOfWeek && depositDate <= endOfWeek) {
      return true;
    }

    // Special case: if the note is overdue but was due on a weekend (Saturday or Sunday) of this week
    if (this.isOverdue(note)) {
      const depositDay = depositDate.getDay(); // 0 for Sunday, 6 for Saturday
      const isWeekend = depositDay === 0 || depositDay === 6; // Check if it's Saturday or Sunday

      // If it's a weekend day and it falls within this week's range
      if (isWeekend && depositDate >= startOfWeek && depositDate <= endOfWeek) {
        return true;
      }
    }

    return false;
  }

  isOverdue(note: Note): boolean {
    if (note.isDeposited) return false;

    const today = new Date();
    const depositDate = new Date(note.depositDateTime);
    return depositDate < today;
  }

  getRemainingDays(note: Note): number {
    const today = new Date();
    const depositDate = new Date(note.depositDateTime);

    if (note.isDeposited || depositDate < today) {
      return 0;
    }

    const diffTime = depositDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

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

  getProgressBarWidth(note: Note): number {
    if (note.isDeposited || this.getRemainingDays(note) <= 0) {
      return 100; // Full width for deposited or overdue notes
    }

    return Math.min((this.getRemainingDays(note) / 14) * 100, 100);
  }
}
