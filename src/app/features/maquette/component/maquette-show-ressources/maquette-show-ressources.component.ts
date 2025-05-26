import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Ressource } from 'app/features/ressource/models/ressource.model';
import { MaquetteService } from 'app/services/maquette.service';
import { RessourceService } from 'app/services/ressource.service';
import { Maquette } from '../../models/maquette.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-maquette-show-ressources',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './maquette-show-ressources.component.html',
  styleUrl: './maquette-show-ressources.component.css'
})
export class MaquetteShowRessourcesComponent implements OnInit {
  ressources: Ressource[] = [];
  maquette?: Maquette;
  maquetteId = -1; 
  
  loading = false;
  error: string | null = null;

  constructor(private ressourceService: RessourceService, private maquetteService: MaquetteService, private route: ActivatedRoute){}

  ngOnInit(): void {
    this.maquetteId = +this.route.snapshot.paramMap.get('maquetteId')!;
    if (this.maquetteId >= 0) {
      this.loadRessources();
    }
  }

  loadRessources(): void {
    this.loading = true;
    this.maquetteService.getOne(this.maquetteId).subscribe({
      next: (data) => {
        this.maquette = data;
        console.log(this.maquette);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la maquette';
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
