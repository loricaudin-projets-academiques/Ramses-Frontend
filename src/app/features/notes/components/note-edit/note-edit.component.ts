import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { LoadingComponent } from '../../../../shared/components/loading/loading.component';
import { NoteComponent } from '../note/note.component';
import { CommonComponentComponent } from '../../../../shared/components/common-component/common-component.component';
import { AuthService } from '../../../../core/services/auth.service';
import { AbstractComponent } from '../../../../shared/components/common-component/abstract/abstract.component';
import { FormNoteComponent } from '../form/form-note.component';
import { User } from '../../../users/models/user';
import { filter } from 'rxjs';
import { UserService } from '../../../users/services/user.service';

@Component({
  selector: 'app-note-details',
  standalone: true,
  imports: [
    CommonComponentComponent,
    FormNoteComponent,
  ],
  templateUrl: './note-edit.component.html',
  styleUrl: './note-edit.component.css',
})
export class NoteEditComponent extends AbstractComponent implements OnInit {
  note: Note | undefined;
  user!: User;
  id: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private userService: UserService,
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        onClick: () => {
          if (this.note) {
            this.router.navigate(['/notes', this.note.id, 'details']);
          }
        },
      },
      {
        side: false,
        type: 'save',
        onClick: () => {
          if (this.note) {
            const btn = document.getElementById('notesubmit');
            if (btn) {
              btn.click();
            }
          }
        },
      },
    ];
  }

  onUpdateNote(note: Note) {
    this.router.navigate(['/notes', note.id, 'details']);
  }

  ngOnInit() {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
    ).subscribe(user => {
      this.id = null;
      this.note = undefined;
      this.loading = true;
      this.user = user;

      const noteId = this.route.snapshot.paramMap.get('id');
      if (noteId) {
        this.id = parseInt(noteId);
        if (isNaN(this.id)) {
          this.id = null;
          this.errorMessage = 'Mauvais ID';
          this.loading = false;
        }
      }
      const noteDetailsObservable = this.noteService.getNoteDetails(this.id);
      if (noteDetailsObservable) {
        noteDetailsObservable.subscribe({
          next: (note) => {
            console.log(note);
            this.note = note;
            this.titlePage = `<i class='fa-solid fa-book'></i> Edition de ${note.subject.label} pour ${note.group.name} de ${note.assignedTeacher.casId}`;
            this.loading = false;
          },
          error: (error) => {
            this.errorMessage = error.error.message;
            this.loading = false;
          },
        });
      }
    });

  }
}
