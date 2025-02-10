import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { Ressource } from '../../models/ressource.model';
import { RessourceService } from '../../service/ressource.service';
import { MaquetteService } from '../../../maquette/service/maquette.service';
import { Maquette } from '../../../maquette/models/maquette.model';

@Component({
  selector: 'app-ressource-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ressource-list.component.html',
  styleUrls: []
})
export class RessourceListComponent implements OnInit {
  ressources: Ressource[] = [];
  maquette: Maquette | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private ressourceService: RessourceService,
    private maquetteService: MaquetteService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Abonnement aux paramètres de l'URL pour réagir aux changements d'ID
    this.route.paramMap.subscribe(params => {
      const maquetteId = params.get('id');
      if (maquetteId) {
        const id = +maquetteId;
        this.fetchMaquette(id);
        this.fetchRessources(id);
      }
    });
    const maquetteId = this.route.snapshot.paramMap.get('id');
    console.log("éuoyf")
    if (maquetteId) {
      console.log("oui")
      this.loadMaquette(+maquetteId);
      this.loadRessources(+maquetteId);
    }
  }

  private fetchMaquette(id: number): void {
    this.error = null;
    this.maquetteService.getOne(id).subscribe({
      next: data => (this.maquette = data),
      error: err => {
        this.error = 'Erreur lors du chargement de la maquette';
        console.error('Erreur:', err);
      }
    });
  }

  private fetchRessources(maquetteId: number): void {
    this.loading = true;
    this.error = null;
    this.ressourceService.getByMaquette(maquetteId)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: data => {
          console.log('Ressources récupérées:', data);
          this.ressources = data;
        },
        error: err => {
          this.error = 'Erreur lors du chargement des ressources';
          console.error('Erreur:', err);
        }
      });
  }

  deleteRessource(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      this.ressourceService.delete(id).subscribe({
        next: () => {
          // Supprime la ressource supprimée de la liste
          this.ressources = this.ressources.filter(r => r.id !== id);
        },
        error: err => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }

  // TrackBy pour optimiser le *ngFor
  trackByRessource(index: number, ressource: Ressource): number {
    return ressource.id;
  }
}
