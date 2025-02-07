import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaquetteService } from '../../services/maquette.service';
import { Maquette } from '../../models/maquette.model';

@Component({
  selector: 'app-maquette-list',
  templateUrl: './maquette-list.component.html',
  styleUrls: [],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class MaquetteListComponent implements OnInit {
  maquettes: Maquette[] = [];
  loading = false;
  error: string | null = null;

  constructor(private maquetteService: MaquetteService) {}

  ngOnInit(): void {
    this.loadMaquettes();
  }

  loadMaquettes(): void {
    this.loading = true;
    this.maquetteService.getAll().subscribe({
      next: (data) => {
        this.maquettes = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des maquettes';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  deleteMaquette(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette maquette ?')) {
      this.maquetteService.delete(id).subscribe({
        next: () => {
          this.maquettes = this.maquettes.filter(m => m.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }
}