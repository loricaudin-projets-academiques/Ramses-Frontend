import { Component, OnInit } from '@angular/core';
import { HoraireService } from '../services/horaire.service';

@Component({
  selector: 'app-horaire',
  templateUrl: './horaire.component.html',
  styleUrls: ['./horaire.component.css']
})
export class HoraireComponent implements OnInit {
  horaires: any[] = []; // Stocke les horaires récupérés
  error: string | null = null; // Message d'erreur

  constructor(private horaireService: HoraireService) {}

  ngOnInit(): void {
    this.fetchHoraires();
  }

  // Fonction pour récupérer tous les horaires
  fetchHoraires(): void {
    this.horaireService.getAllHoraires().subscribe({
      next: (data) => {
        this.horaires = data;
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des horaires';
        console.error(err);
      },
    });
  }

  // Fonction pour valider un horaire
  validateHoraire(horaireId: number): void {
    this.horaireService.validateHoraire(horaireId).subscribe({
      next: () => {
        this.horaires = this.horaires.map((h) =>
          h.id === horaireId ? { ...h, valide: true } : h
        );
      },
      error: (err) => {
        this.error = 'Erreur lors de la validation de l\'horaire';
        console.error(err);
      },
    });
  }
}
