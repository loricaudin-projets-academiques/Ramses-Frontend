import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PlanificationService } from '../../service/planification.service';
import { RessourceService } from '../../../ressource/service/ressource.service';
import { Ressource } from '../../../ressource/models/ressource.model';
import { Planification } from '../../models/planification.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { MaquetteService } from '../../../maquette/service/maquette.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-planning-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BackgroundAnimationComponent],
  templateUrl: './planning-grid.component.html',
  styleUrls: []
})
export class PlanningGridComponent implements OnInit {
  planifications: Planification[] = [];
  ressources: Ressource[] = [];
  semaines: number[] = Array.from({length: 30}, (_, i) => i + 1); // 30 semaines par défaut
  loading = false;
  error: string | null = null;
  selectedSemaine = 1;

  constructor(
    private planificationService: PlanificationService,
    private ressourceService: RessourceService,
    private maquetteService: MaquetteService,
  ) {}

  ngOnInit(): void {
    this.loadRessources();
    this.loadPlanifications(this.selectedSemaine);
  }

  loadRessources(): void {
    this.ressourceService.getAll().subscribe({
      next: (data) => {
        this.ressources = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        console.error('Erreur:', err);
      }
    });
  }

  loadPlanifications(semaine: number): void {
    this.loading = true;
    this.planificationService.getBySemaine(semaine).subscribe({
      next: (data) => {
        this.planifications = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des planifications';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  

  onSemaineChange(semaine: number): void {
    this.selectedSemaine = semaine;
    this.loadPlanifications(semaine);
  }

  getRessourcePlanification(ressourceId: number): Planification | undefined {
    return this.planifications.find(p => p.ressourceId === ressourceId);
  }

  getHeuresTotal(planification: Planification): number {
    return planification.nbHeuresCM + planification.nbHeuresTD + planification.nbHeuresTP;
  }

  

  deletePlanification(ressourceId: number): void {
    const planification = this.getRessourcePlanification(ressourceId);
    if (!planification) {
      alert("Aucune planification trouvée pour cette ressource.");
      return;
    }

    if (!confirm("Êtes-vous sûr de vouloir supprimer cette planification ?")) {
      return;
    }

    // Réinitialise l'erreur et active le spinner de chargement
    this.error = null;
    this.loading = true;

    this.planificationService.delete(planification.id)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: () => {
          // Recharge la liste des planifications après suppression
          this.loadPlanifications(this.selectedSemaine);
        },
        error: (err) => {
          this.error = "Erreur lors de la suppression de la planification";
          console.error("Erreur:", err);
        }
      });
  }

  onEditRessource(ressource: Ressource): void {
    const modifications: Partial<Ressource> = {
      heuresCM: ressource.heuresCM ? ressource.heuresCM + 1 : 1
    };

    this.ressourceService.update(ressource.id, modifications).subscribe({
      next: (updatedRessource) => {
        console.log('Ressource mise à jour', updatedRessource);
        const index = this.ressources.findIndex(r => r.id === ressource.id);
        if (index !== -1) {
          this.ressources[index] = updatedRessource;
        }
      },
      error: (err) => {
        console.error("Erreur lors de la mise à jour de la ressource", err);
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
}