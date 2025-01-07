import { Component, OnInit } from '@angular/core';
import { RgpdService } from '../rgpd.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rgpd-logs',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './rgpd-logs.component.html',
  styleUrl: './rgpd-logs.component.css'
})

export class RgpdLogsComponent implements OnInit {
  logs: any[] = []; // Contient les logs RGPD récupérés
  isLoading = true; // Indicateur de chargement
  errorMessage = ''; // Message d'erreur (si besoin)

  constructor(private rgpdService: RgpdService) {}

  ngOnInit(): void {
    this.getAllLogs();
  }

  // Récupérer tous les logs RGPD
  getAllLogs(): void {
    this.isLoading = true;
    this.rgpdService.getAllRgpdLogs().subscribe({
      next: (data) => {
        this.logs = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la récupération des logs RGPD.';
        this.isLoading = false;
        console.error(error);
      }
    });
  }
}
