import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../../services/note.service";
import {Note} from "../../models/note";
import {NoteComponent} from "../note/note.component";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../../core/services/auth.service";
import {AbstractComponent} from "../../../../shared/components/common-component/abstract/abstract.component";

@Component({
  selector: 'app-note-details',
  standalone: true,
  imports: [
    NoteComponent,
    CommonComponentComponent,
  ],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class NoteDetailsComponent extends AbstractComponent implements OnInit {
  note: Note | undefined;
  id: number | null = null;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private authService: AuthService,
  ) {
    super();
    this.titlePage = ''
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/notes',
      },
      {
        side: false,
        type: 'edit',
        onClick: () => {
          if (this.note) {
            this.router.navigate(['/notes', this.note.id, 'edit']);
          }
        }
      }
    ]
  }
  ngOnInit() {
    this.id = null;
    this.note = undefined;
    this.loading = true;
    this.errorMessage = undefined;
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
      noteDetailsObservable.subscribe(
        note => {
          this.note = note;
          this.titlePage = `<i class='fa-solid fa-book'></i> Détails de note ${note.subject.label} pour ${note.group.name} de ${note.assignedTeacher.casId}`
          this.loading = false;
          this.errorMessage = undefined;
        },
        error => {
          this.authService.getNotConnectedUser(error);
          console.error('Erreur lors du chargement de la note:', error);
          this.errorMessage = this.authService.getErrorMessage(error);
          this.loading = false;
        }
      )
    }
  }
}
