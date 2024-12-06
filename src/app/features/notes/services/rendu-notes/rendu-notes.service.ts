import { Injectable } from '@angular/core';
import { RenduNoteModel } from '../../models/rendu-note.model';

@Injectable({
  providedIn: 'root'
})
export class RenduNotesService {

  listeNotes: RenduNoteModel[] = [
    {
      nomMatiere: 'Mathématiques',
      description: "TP Noté",
      dateDevoir: new Date(),
      dateLimiteDepot: new Date(),
      lienDepotTommuss: 'https://google.com',
      estDepose: true,
    },
    {
      nomMatiere: 'PHP',
      dateDevoir: new Date(),
      dateLimiteDepot: new Date(),
      lienDepotTommuss: 'https://google.com',
      estDepose: false,
    }
  ]

  constructor() { }
}
