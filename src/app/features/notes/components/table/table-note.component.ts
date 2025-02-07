import {Component, Input} from '@angular/core';
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {DatePipe, TitleCasePipe} from "@angular/common";
import {Note} from "../../models/note";
import {RouterLink} from "@angular/router";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table-notes',
  standalone: true,
  imports: [
    CommonModule,
    TemplateTableComponent,
    DatePipe,
    TitleCasePipe,
    RouterLink
  ],
  templateUrl: './table-note.component.html',
  styleUrl: './table-note.component.css'
})
export class TableNoteComponent {
    @Input() notes: Note[] = []
    headers: string[] = [
      'Sujet',
      'Date du test',
      'Date de dépôt',
      'Déposé',
      'Professeur',
    ]

    public notesStatus = {
      nonRendu: 0,
      retard: 0
    }

    constructor() {}

    getAmountNotesRetard(): number {
      let total = 0;
      this.notes.forEach(note => {
        if (this.isPastDepositDate(note.depositDateTime, note.isDeposited)) {
          total++;
        }
      });
      return total
    }

    getAmountNotesNonRendues(): number {
      let total = 0;
      this.notes.forEach(note => {
        if (!note.isDeposited) {
          total++;
        }
      });
      return total
    }

    isPastDepositDate(depositDateTime: string | Date, isDeposited: boolean): boolean {
      if (isDeposited) {
        return false;
      }
      return new Date(depositDateTime) < new Date();
    }
}
