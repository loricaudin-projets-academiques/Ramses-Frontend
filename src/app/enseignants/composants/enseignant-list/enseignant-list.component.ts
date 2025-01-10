import { Component, OnInit } from '@angular/core';
import { EnseignantService } from '../../../services/enseignant.service';

@Component({
  selector: 'app-enseignant-list',
  templateUrl: './enseignant-list.component.html',
  styleUrls: ['./enseignant-list.component.css']
})
export class EnseignantListComponent implements OnInit {
  enseignants: any[] = []; // Stocke les enseignants récupérés
  loading: boolean = true; // Indique si les données sont en cours de chargement
  error: string | null = null; // Message d'erreur en cas d'échec

  constructor(private enseignantService: EnseignantService) {}

  ngOnInit(): void {
    this.fetchEnseignants();
  }

  // Fonction pour récupérer les enseignants depuis le service
  fetchEnseignants(): void {
    this.loading = true; // Indique le début du chargement
    this.error = null;

    this.enseignantService.getAllEnseignants().subscribe({
      next: (data) => {
        this.enseignants = data;
        this.loading = false; // Chargement terminé
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des enseignants.';
        console.error(err);
        this.loading = false; // Arrête l'indicateur de chargement même en cas d'erreur
      }
    });
  }
}
