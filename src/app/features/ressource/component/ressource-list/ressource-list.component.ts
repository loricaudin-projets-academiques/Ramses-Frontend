import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Ressource } from '../../models/ressource.model';
import { RessourceService } from '../../service/ressource.service';
import { MaquetteService } from '../../../maquette/service/maquette.service';
import { Maquette } from '../../../maquette/models/maquette.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { MaquetteListComponent } from '../../../maquette/component/maquette-list/maquette-list.component';


@Component({
  selector: 'app-ressource-list',
  standalone: true,
  imports: [CommonModule, RouterModule, BackgroundAnimationComponent, MaquetteListComponent],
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
    // const maquetteId = this.route.snapshot.paramMap.get('id');
    // console.log(this.route)
    // if (maquetteId) {
    //   this.loadMaquette(+maquetteId);
    //   this.loadRessources(+maquetteId);
    // }
    this.loadAllRessources();
  }

  loadMaquette(id: number): void {
    this.maquetteService.getOne(id).subscribe({
      next: (data) => {
        this.maquette = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la maquette';
        console.error('Erreur:', err);
      }
    });
  }

  loadAllRessources(): void {
    this.loading = true;
    this.ressourceService.getAll().subscribe({
      next: (data) => {
        this.ressources = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  loadRessources(maquetteId: number): void {
    this.loading = true;
    this.ressourceService.getByMaquette(maquetteId).subscribe({
      next: (data) => {
        this.ressources = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  deleteRessource(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      this.ressourceService.delete(id).subscribe({
        next: () => {
          this.ressources = this.ressources.filter(r => r.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }
}