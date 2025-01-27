import { Component, OnInit } from '@angular/core';
import { AffectationsService, Affectation } from '../services/affectations.service';

@Component({
  selector: 'app-affectations',
  templateUrl: './affectations.component.html',
  styleUrls: ['./affectations.component.scss']
})
export class AffectationsComponent implements OnInit {
  enseignantId = 1; 
  validAffectations: Affectation[] = [];

  constructor(private affectationsService: AffectationsService) {}

  ngOnInit(): void {
    // Ex. : au démarrage, on charge les affectations validées
    this.loadValidAffectations();
  }

  loadValidAffectations() {
    this.affectationsService.getValidAffectationsByEnseignant(this.enseignantId)
      .subscribe({
        next: (data) => {
          this.validAffectations = data;
        },
        error: (err) => {
          console.error('Erreur lors de la récupération des affectations validées', err);
        }
      });
  }

  // Exemple : un bouton pour passer "valide = false" (invalider)
  invaliderAffectation(affectation: Affectation) {
    this.affectationsService.updateValide(affectation.id, false)
      .subscribe({
        next: (updated) => {
          console.log('Affectation mise à jour :', updated);
          // Recharger la liste
          this.loadValidAffectations();
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour', err);
        }
      });
  }
}
