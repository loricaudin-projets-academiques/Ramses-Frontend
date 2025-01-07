import { Component } from '@angular/core';
import { RgpdService } from '../rgpd.service';

@Component({
  selector: 'app-data-management',
  standalone: true,
  imports: [],
  templateUrl: './data-management.component.html',
  styleUrl: './data-management.component.css'
})

export class DataManagementComponent {
  userId = 1; // Id de l'utilisateur connecté

  constructor(private rgpdService: RgpdService) {}

  exportData() {
    // Fonction pour exporter les données
  }

  deleteData() {
    this.rgpdService.deleteUserData(this.userId).subscribe(response => {
      console.log('Data deleted:', response);
    });
  }
}
