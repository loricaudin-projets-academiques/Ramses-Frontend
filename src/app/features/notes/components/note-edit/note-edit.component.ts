import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../../services/note.service";
import {Note} from "../../models/note";
import {LoadingComponent} from "../../../../shared/components/loading/loading.component";
import {NoteComponent} from "../note/note.component";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../../core/services/auth.service";

@Component({
  selector: 'app-note-details',
  standalone: true,
  imports: [
    LoadingComponent,
    NoteComponent,
    CommonComponentComponent
  ],
  templateUrl: './note-edit.component.html',
  styleUrl: './note-edit.component.css'
})
export class NoteEditComponent implements OnInit {
  loading: boolean = false;
  note: Note | undefined;
  errorMessage: string | null = null;
  id: number | null = null;
  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private authService: AuthService,
  ) {
  }


  ngOnInit() {
    this.id = null;
    this.note = undefined;
    this.loading = true;
    this.errorMessage = null;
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
          this.loading = false;
        },
        error => {
          console.error('Erreur lors du chargement de la note:', error);
          this.errorMessage = this.authService.getErrorMessage(error);
          this.loading = false;
        }
      )
    }
  }
}
