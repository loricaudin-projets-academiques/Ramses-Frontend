import { Injectable } from '@angular/core';
import { OffreModel } from '../models/offre/offre-model';
@Injectable({
  providedIn: 'root'
})
export class OffreService {

  offresExample : OffreModel[] = [
    {
      id_offre_sa: 1,
      type: 'stage',
      titre: 'Développeur Front-End',
      description: 'Lorem ipsum dolor sit amet',
      candidatures: [],
      debut: new Date('2021-01-01'),
      fin: new Date('2021-06-30'),
      statut: 'Non pourvu'
    },
    {
      id_offre_sa: 2,
      type: 'alternance',
      titre: 'Développeur Back-End',
      description: 'Lorem ipsum dolor sit amet',
      candidatures: [],
      debut: new Date('2021-01-01'),
      fin: new Date('2021-06-30'),
      statut: 'Non pourvu'
    },
    {
      id_offre_sa: 3,
      type: 'stage',
      titre: 'Développeur Full-Stack',
      description: 'Lorem ipsum dolor sit amet',
      candidatures: [],
      debut: new Date('2021-01-01'),
      fin: new Date('2021-06-30'),
      statut: 'Non pourvu'
    },
  ];
  constructor() { }

  getOffres() {
    return this.offresExample;
  }

  getOffre(id: number): OffreModel | undefined {
    return this.offresExample.find(offre => offre.id_offre_sa == id);
  }
}
