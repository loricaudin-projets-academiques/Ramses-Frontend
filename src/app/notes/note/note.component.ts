import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../../services/notes/note.service";
import {Note} from "../../models/note";

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [],
  templateUrl: './note.component.html',
  styleUrl: './note.component.css'
})
export class NoteComponent implements OnInit {
  id: number | null = null;
  notes: Note[] = [];
  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const tmpId = this.route.snapshot.paramMap.get('id');
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/mesnotes']);
      }
    }
    this.noteService.getNotesOfTeacher(this.id).subscribe(notes => {
      this.notes = notes;
    })
  }
}
