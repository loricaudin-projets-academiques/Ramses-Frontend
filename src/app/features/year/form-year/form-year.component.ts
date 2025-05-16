import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { YearService } from 'app/services/year/year.service';
import { Year } from '../year';

@Component({
  selector: 'app-form-year',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './form-year.component.html',
})
export class FormYearComponent implements OnInit {
  
  startYearNumber = 1900;
  endYearNumber = 1901;
  error: string | null = null;
  isEditing = false;
  idYear = 0;

  constructor(private router: Router, private yearService: YearService, private route: ActivatedRoute) {}

  ngOnInit(): void {
      const yearId = this.route.snapshot.paramMap.get('id');

      if(yearId) {
        this.isEditing = true;
        this.idYear = parseInt(yearId);
        this.loadYear(parseInt(yearId));
      }
  }

  loadYear(id: number) {
    this.yearService.getOne(id).subscribe({
      next: (data: Year) => {
        this.startYearNumber = new Date(data.startYear).getFullYear();
        this.endYearNumber = new Date(data.endYear).getFullYear();
      }
    })
  }

  onSubmit() {
    if(this.isEditing) {
      const yearData = {
        startYear: new Date(this.startYearNumber, 0, 1),
        endYear: new Date(this.endYearNumber, 0, 1),
        updatedAt: new Date(),
      };

      const request = this.yearService.update(this.idYear, yearData);

      request.subscribe({
        next: () => {
          console.log("✅ Année enregistrée avec succès !");
          this.router.navigate(['/years']);
        },
        error: (err) => {
          this.error = 'Erreur lors de la modification';
          console.error("❌ Erreur backend :", err);
        }
      })
    } else {
      console.log('Formulaire soumis', this.startYearNumber, this.endYearNumber);
      const yearData = {
        startYear: new Date(this.startYearNumber, 0, 1),
        endYear: new Date(this.endYearNumber, 0, 1),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      console.log("🔍 Données envoyées :", yearData);
  
      const request = this.yearService.create(yearData);
  
      request.subscribe({
        next: () => {
          console.log("✅ Année enregistrée avec succès !");
          this.router.navigate(['/years']);
        },
        error: (err) => {
          this.error = 'Erreur lors de l\'enregistrement';
          console.error("❌ Erreur backend :", err);
        }
      })
    }
  }

  updateEndYear() {
    this.endYearNumber = this.startYearNumber + 1;
  }
}
