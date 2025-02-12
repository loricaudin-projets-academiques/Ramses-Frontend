import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { TemplateTableComponent } from '../../../../shared/components/template-table/template-table.component';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { Note } from '../../models/note';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table-notes-admin',
  standalone: true,
  imports: [
    CommonModule,
    TemplateTableComponent,
    DatePipe,
    RouterLink
  ],
  templateUrl: './table-note.component.html',
  styleUrl: './table-note.component.css'
})
export class TableNoteAdminComponent {
    @Input() notes: Note[] = []
    @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();
    @Output() errorMessage: EventEmitter<string | undefined> = new EventEmitter();
    @Output() successMessage: EventEmitter<string | undefined> = new EventEmitter();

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

    isIntroModalOpen = false;

    constructor() {}

    ngOnInit(): void {}

    openIntroModal(): void {
      this.isIntroModalOpen = true;
    }

    closeIntroModal(): void {
      this.isIntroModalOpen = false;
    }

    /**
     * Retourne le nombre de notes proches de l'échéance de rendu de 3 semaines
     */
    getAmountNotesNearDepositDate(): number {
      let total = 0;
      this.notes.forEach(note => {
        let timeDiff = new Date(note.depositDateTime).getTime() - new Date().getTime()
        let dayDiff = Math.round(timeDiff / (1000 * 3600 * 24))

        if (dayDiff <= 20 && dayDiff > 0 && !note.isDeposited) {
          total++;
        }
      });
      return total
    }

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

    /**
     * R
     * @param depositDateTime
     * @param isDeposited
     * @returns True si la différence entre la date actuelle et la date de rendu est de 20 jours ou moins
     */
    isEcheanceProche(depositDateTime: string | Date, isDeposited: boolean): boolean {
      if (isDeposited) {
        return false;
      }

      const diffJours = Math.round((new Date(depositDateTime).getTime() - new Date().getTime()) / (1000 * 3600 * 24))

      return diffJours <= 20 && diffJours > 0
    }
}
