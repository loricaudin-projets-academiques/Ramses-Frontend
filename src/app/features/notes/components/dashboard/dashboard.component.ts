import { Component, OnInit } from '@angular/core';
import { Note } from '../../models/note';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { TableNoteComponent } from '../table/table-note.component';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { MenuItem } from '@shared/models/menu-item';
import { filter, switchMap } from 'rxjs';
import { UserService } from '../../../users/services/user.service';
import { RoleService } from '../../../users/services/roles.service';
import { User } from '../../../users/models/user';
import { CommonModule, DatePipe } from '@angular/common';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    RouterLink,
    ConfirmationModalComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent extends AbstractComponent implements OnInit {
  id: string | null = null;
  notes: Note[] = [];
  filteredNotes: Note[] = [];
  user?: User;
  menuItempsModalAjouter: MenuItem[] = [
    {
      side: false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('notesubmit');
        if (submit) {
          submit.click();
        }
      },
    },
  ];

  noteToUpdate: Note | null = null;
  isConfirmationModalOpen = false;

  sortOptions = [
    { id: 'module-asc', name: 'Module (A-Z)' },
    { id: 'module-desc', name: 'Module (Z-A)' },
    { id: 'test-date-asc', name: 'Date du test (croissant)' },
    { id: 'test-date-desc', name: 'Date du test (décroissant)' },
    { id: 'deposit-date-asc', name: 'Date de dépôt (croissant)' },
    { id: 'deposit-date-desc', name: 'Date de dépôt (décroissant)' }
  ];
  currentSort = 'module-asc';

  searchTerm = '';

  viewOptions = [
    { id: 'module', name: 'Par module', icon: 'fa-th-large' },
    { id: 'table', name: 'Tableau', icon: 'fa-table' }
  ];
  currentView = 'module';

  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router,
    private userService: UserService,
    private roleService: RoleService,
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'home',
        link: '/',
      },
      {
        side: false,
        type: 'add',
        onClick: () => {
          const btnModal = document.getElementById('btn-static-modal');
          if (btnModal) {
            btnModal.click();
          }
        },
      },
    ];
    this.titlePage = '<i class=\'fa-solid fa-book\'></i> Mes Notes';
  }

  onCreateNote(note: Note) {
    this.notes.push(note);
    const modal = document.getElementById('static-modal');
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  isStudent = false;

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
      switchMap(user => {
        this.user = user;
        return this.roleService.getAllRolesByUserId(user.id);
      })
    ).subscribe(roles => {
      const tmpId = this.route.snapshot.paramMap.get('id');
      this.loading = true;
      this.errorMessage = undefined;

      this.isStudent = roles.some(role => role.name === "STUDENT");

      if (this.isStudent) {
        this.titlePage = '<i class=\'fa-solid fa-book\'></i> Mes Notes';
        this.noteService.getStudentNotes().subscribe({
          next: (notes) => {
            this.notes = notes;
            this.filteredNotes = [...notes]; // Initialize filteredNotes
            this.applyFilter(); // Apply initial filtering and sorting
            this.loading = false;
          },
          error: (error) => {
            this.notes = [];
            this.filteredNotes = [];
            this.loading = false;
            this.errorMessage = error.error.message;
          }
        });
      } else {
        if (tmpId) {
          this.id = tmpId;
          if (!this.id) {
            this.id = null;
            this.router.navigate(['/notes']);
          }
        }
        this.noteService.getNotesOfTeacher(this.id).subscribe({
          next: (notes) => {
            this.notes = notes;
            this.filteredNotes = [...notes]; // Initialize filteredNotes
            this.applyFilter(); // Apply initial filtering and sorting
            this.loading = false;
            this.errorMessage = undefined;
          },
          error: (error) => {
            this.notes = [];
            this.filteredNotes = [];
            this.loading = false;
            this.errorMessage = error.error.message;
          }
        });
      }
    });
  }

  getGroupedNotes() {
    const moduleMap = new Map();

    this.notes.forEach(note => {
      if (!moduleMap.has(note.subject.id)) {
        moduleMap.set(note.subject.id, {
          id: note.subject.id,
          name: note.subject.label,
          codeApogee: note.subject.codeApogee,
          notes: []
        });
      }

      moduleMap.get(note.subject.id).notes.push(note);
    });

    return Array.from(moduleMap.values());
  }

  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
    this.applyFilter();
  }

  onSortChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      this.currentSort = target.value;
      this.applyFilter();
    }
  }

  setView(viewId: string): void {
    this.currentView = viewId;
  }

  toggleDepositStatus(note: Note): void {
    this.noteToUpdate = { ...note };

    this.isConfirmationModalOpen = true;
  }

  confirmStatusChange(): void {
    if (!this.noteToUpdate) return;

    this.noteToUpdate.isDeposited = !this.noteToUpdate.isDeposited;

    this.noteService.updateNote(this.noteToUpdate).subscribe({
      next: (updatedNote) => {
        const index = this.notes.findIndex(n => n.id === updatedNote.id);
        if (index !== -1) {
          this.notes[index] = updatedNote;
        }
        this.applyFilter();

        this.isConfirmationModalOpen = false;

        this.showToast(
          updatedNote.isDeposited
            ? 'La note a bien été marquée comme déposée'
            : 'La note a bien été marquée comme non déposée'
        );
      },
      error: (error) => {
        this.isConfirmationModalOpen = false;

        this.softErrorMessage = `Erreur lors de la mise à jour du statut de dépôt: ${error.error.message}`;
      }
    });
  }

  onCancelModal(): void {
    this.isConfirmationModalOpen = false;
    this.noteToUpdate = null;
  }

  showToast(message: string): void {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 transition-opacity duration-500';
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 500);
    }, 3000);
  }

  applyFilter(): void {
    if (this.searchTerm.trim() !== '') {
      const searchTermLower = this.searchTerm.toLowerCase().trim();
      this.filteredNotes = this.notes.filter(note =>
        note.subject.label.toLowerCase().includes(searchTermLower) ||
        note.group.name.toLowerCase().includes(searchTermLower) ||
        note.assignedTeacher.firstName.toLowerCase().includes(searchTermLower) ||
        note.assignedTeacher.lastName.toLowerCase().includes(searchTermLower) ||
        (note.description && note.description.toLowerCase().includes(searchTermLower))
      );
    } else {
      this.filteredNotes = [...this.notes];
    }

    this.filteredNotes.sort((a, b) => {
      switch (this.currentSort) {
        case 'module-asc':
          return a.subject.label.localeCompare(b.subject.label);

        case 'module-desc':
          return b.subject.label.localeCompare(a.subject.label);

        case 'test-date-asc':
          const testDateA = new Date(a.testDateTime);
          const testDateB = new Date(b.testDateTime);
          return testDateA.getTime() - testDateB.getTime();

        case 'test-date-desc':
          const testDateA2 = new Date(a.testDateTime);
          const testDateB2 = new Date(b.testDateTime);
          return testDateB2.getTime() - testDateA2.getTime();

        case 'deposit-date-asc':
          const depositDateA = new Date(a.depositDateTime);
          const depositDateB = new Date(b.depositDateTime);
          return depositDateA.getTime() - depositDateB.getTime();

        case 'deposit-date-desc':
          const depositDateA2 = new Date(a.depositDateTime);
          const depositDateB2 = new Date(b.depositDateTime);
          return depositDateB2.getTime() - depositDateA2.getTime();

        default:
          return a.subject.label.localeCompare(b.subject.label);
      }
    });
  }
}
