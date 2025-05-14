import { Component, OnInit } from '@angular/core';
import { Note } from '../models/note';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { NoteService } from '../services/note.service';
import { CommonComponentComponent } from '@shared/components/common-component/common-component.component';
import { TableNoteComponent } from './table/table-note.component';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { TemplateModalComponent } from '@shared/components/template-modal/template-modal.component';
import { FormNoteComponent } from './form/form-note.component';
import { MenuItem } from '@shared/models/menu-item';
import { filter } from 'rxjs';
import { UserService } from '../../users/services/user.service';
import { User } from '../../users/models/user';
import { SidebarComponent } from './sidebar/sidebar.component';
import { StudentNotesComponent } from './student-notes/student-notes.component';
import {CommonModule, DatePipe} from '@angular/common';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableNoteComponent,
    TemplateModalComponent,
    FormNoteComponent,
    SidebarComponent,
    RouterOutlet,
    StudentNotesComponent,
    CommonModule,
    DatePipe,
  ],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css',
})
export class NotesComponent extends AbstractComponent implements OnInit {
  id: number | null = null;
  notes: Note[] = [];
  user?: User;
  isStudent = false;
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
    ];
    this.titlePage = '<i class=\'fa-solid fa-book\'></i> Notes';
  }

  onCreateNote(note: Note) {
    this.notes.push(note);
    const modal = document.getElementById('static-modal');
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
    ).subscribe(user => {
      this.loading = true;
      this.errorMessage = undefined;
      this.user = user;

      // Vérifier si l'utilisateur est un étudiant
      this.isStudent = user.role === "STUDENT";

      if (this.isStudent) {
        // Pour les étudiants, pas besoin de bouton d'ajout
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
        // Pour les enseignants, ajouter le bouton d'ajout
        this.menuItems.push({
          side: false,
          type: 'add',
          onClick: () => {
            const btnModal = document.getElementById('btn-static-modal');
            if (btnModal) {
              btnModal.click();
            }
          },
        });

        this.titlePage = '<i class=\'fa-solid fa-book\'></i> Mes Notes';
        const tmpId = this.route.snapshot.paramMap.get('id');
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

  // Ajouter cette méthode dans notes.component.ts
  getGroupedNotes() {
    // Créer un map pour regrouper les notes par sujet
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

    // Convertir le map en tableau pour l'affichage
    return Array.from(moduleMap.values());
  }
}
