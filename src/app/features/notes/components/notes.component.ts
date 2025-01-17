import {Component, OnInit} from '@angular/core';
import {Note} from "../../users/models/note";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {NoteService} from "../services/note.service";
import {NoteComponent} from "./note/note.component";
import {LoadingComponent} from "../../../shared/components/loading/loading.component";
import {DatePipe, TitleCasePipe} from "@angular/common";

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    NoteComponent,
    LoadingComponent,
    DatePipe,
    RouterLink,
    TitleCasePipe
  ],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css'
})
export class NotesComponent implements OnInit {
  id: number | null = null;
  notes: Note[] = [];
  loading: boolean = false;
  errorMessage: string | null = null;
  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const tmpId = this.route.snapshot.paramMap.get('id');
    this.loading = true;
    this.errorMessage = null;
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/mesnotes']);
      }
    }
    this.noteService.getNotesOfTeacher(this.id).subscribe(
      notes => {
        this.notes = notes;
        this.loading = false;
      },
      error => {
        this.notes = [];
        this.loading = false;
        this.errorMessage = this.noteService.getErrorMessage(error);
        console.error('Erreur lors du chargement des notes:', error);
      }
    )

  }
}
