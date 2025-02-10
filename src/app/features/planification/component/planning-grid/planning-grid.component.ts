import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { PlanificationService } from '../../service/planification.service';
import { RessourceService } from '../../../ressource/service/ressource.service';
import { Ressource } from '../../../ressource/models/ressource.model';
import { Planification } from '../../models/planification.model';

@Component({
  selector: 'app-planning-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './planning-grid.component.html',
  styleUrls: []
})
export class PlanningGridComponent implements OnInit {
  planifications: Planification[] = [];
  ressources: Ressource[] = [];
  // Génère un tableau [1, 2, …, 30] représentant 30 semaines par défaut
  semaines: number[] = Array.from({ length: 30 }, (_, i) => i + 1);
  loading = false;
  error: string | null = null;
  selectedSemaine = 1;

  // Map pour associer rapidement une planification à une ressource (clé : ressourceId)
  planificationMap = new Map<number, Planification>();

  constructor(
    private planificationService: PlanificationService,
    private ressourceService: RessourceService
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
    this.planificationService.getBySemaine(semaine)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (data) => {
          this.planifications = data;
          this.buildPlanificationMap();
        },
        error: (err) => {
          this.error = 'Erreur lors du chargement des planifications';
          console.error('Erreur:', err);
        }
      });
  }

  onSemaineChange(semaine: number): void {
    this.selectedSemaine = semaine;
    this.loadPlanifications(semaine);
  }

  /**
   * Construit une map associant l'id de la ressource à sa planification
   */
  private buildPlanificationMap(): void {
    this.planificationMap.clear();
    this.planifications.forEach((p) => {
      this.planificationMap.set(p.ressourceId, p);
    });
  }

  /**
   * Retourne la planification associée à une ressource
   */
  getRessourcePlanification(ressourceId: number): Planification | undefined {
    return this.planificationMap.get(ressourceId);
  }

  /**
   * Calcule le total d'heures d'une planification
   */
  getHeuresTotal(planification: Planification): number {
    return planification.nbHeuresCM + planification.nbHeuresTD + planification.nbHeuresTP;
  }

  /**
   * trackBy pour optimiser le rendu de la liste des ressources
   */
  trackByRessource(index: number, ressource: Ressource): number {
    return ressource.id;
  }

  /**
   * Supprime la planification associée à une ressource pour la semaine sélectionnée.
   */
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
}
