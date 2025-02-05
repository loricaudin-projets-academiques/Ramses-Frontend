import {Component, OnInit} from '@angular/core';
import {Note} from "../models/note";
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../services/note.service";
import {TableNoteAdminComponent} from "./table/table-note.component";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../core/services/auth.service";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    RouterLink,
    TableNoteAdminComponent,
    CommonComponentComponent,
  ],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css'
})
export class NotesComponent implements OnInit {
  id: number | null = null;
  notes: Note[] = [];
  loading: boolean = false;
  errorMessage: string | undefined;
  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const tmpId = this.route.snapshot.paramMap.get('id');
    this.loading = true;
    this.errorMessage = undefined;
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
        this.errorMessage = undefined;
      },
      error => {
        this.authService.getNotConnectedUser(error);
        this.notes = [];
        this.loading = false;
        this.errorMessage = this.noteService.getErrorMessage(error);
        console.error('Erreur lors du chargement des notes:', error);
      }
    )

  }
}
