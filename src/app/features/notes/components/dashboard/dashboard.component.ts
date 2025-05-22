import { Component, OnInit } from '@angular/core';
import { Note } from '../../models/note';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { TableNoteComponent } from '../table/table-note.component';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { MenuItem } from '@shared/models/menu-item';
import { filter } from 'rxjs';
import { UserService } from '../../../users/services/user.service';
import { User } from '../../../users/models/user';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    TableNoteComponent,
    CommonModule,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent extends AbstractComponent implements OnInit {
  id: number | null = null;
  notes: Note[] = [];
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

  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router,
    private userService: UserService,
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
    ).subscribe(user => {
      const tmpId = this.route.snapshot.paramMap.get('id');
      this.loading = true;
      this.errorMessage = undefined;
      this.user = user;

      // Check if the user is a student
      this.isStudent = user.role === "STUDENT";

      if (this.isStudent) {
        // For students, fetch their notes
        this.titlePage = '<i class=\'fa-solid fa-book\'></i> Mes Notes';
        this.noteService.getStudentNotes().subscribe({
          next: (notes) => {
            this.notes = notes;
            this.loading = false;
          },
          error: (error) => {
            this.notes = [];
            this.loading = false;
            this.errorMessage = error.error.message;
          }
        });
      } else {
        // For teachers, fetch their notes
        if (tmpId) {
          this.id = parseInt(tmpId);
          if (isNaN(this.id)) {
            this.id = null;
            this.router.navigate(['/notes']);
          }
        }
        this.noteService.getNotesOfTeacher(this.id).subscribe({
          next: (notes) => {
            this.notes = notes;
            this.loading = false;
            this.errorMessage = undefined;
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

  // Group notes by module for display
  getGroupedNotes() {
    // Create a map to group notes by subject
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

    // Convert the map to an array for display
    return Array.from(moduleMap.values());
  }
}
