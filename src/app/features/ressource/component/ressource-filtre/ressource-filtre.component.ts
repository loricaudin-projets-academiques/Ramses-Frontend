import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Maquette } from '../../../maquette/models/maquette.model';
import { MaquetteService } from 'app/services/maquette.service';
import { Semester } from 'app/features/semester/semester';
import { SemesterService } from 'app/services/semester/semester.service';

@Component({
  selector: 'app-ressource-filtre',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ressource-filtre.component.html',
  styleUrls: []
})
export class RessourceFiltreComponent implements OnInit {
  // Utilisation de tableaux pour stocker plusieurs filtres
  selectedFormation: string[] = [];
  selectedSemestre: number[] = [];
  maquettes: Maquette[] = [];
  semesters: Semester[] = [];

  loading = false;
  error: string | null = null;
  
  filters = []; 
  showFilterMenu = false; 
  appliedFilters: { label: string, value: number | string }[] = [];

  @Output() filterChanged = new EventEmitter<{ label: string, value: string | number | Semester }[]>();

  constructor(private maquetteService: MaquetteService, private semesterService: SemesterService) {}
  
    ngOnInit(): void {
      this.loadMaquettes();
      this.loadSemesters();
    }

    loadSemesters(): void {
      this.loading = true;
      this.semesterService.getAll().subscribe({
        next: (data) => {
          this.semesters = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Erreur lors du chargement des semestres';
          this.loading = false;
          console.error('Erreur: ', err);
        }
      });
    }
  
    loadMaquettes(): void {
      this.loading = true;
      this.maquetteService.getAll().subscribe({
        next: (data) => {
          this.maquettes = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Erreur lors du chargement des maquettes/formations';
          this.loading = false;
          console.error('Erreur:', err);
        }
      });
    }

  // Cette fonction affiche ou cache le menu des filtres
  toggleFilterMenu() {
    this.showFilterMenu = !this.showFilterMenu;
  }

  getFilterValue(filter: { label: string, value: string | number | Maquette | Semester }): string {
    if (filter.label === 'Formation') {
      return (filter.value as Maquette).formation;
    }
    if(filter.label === 'Semestre') {
      return String((filter.value as Semester).semesterNumber);
    }
    return String(filter.value);
  }

  // Enregistre les filtres sélectionnés
  applyFilter() {
    // Ajouter les formations sélectionnées
    console.log(this.selectedSemestre);
    this.selectedFormation.forEach((formation) => {
      console.log(this.appliedFilters)
      console.log(formation)
      if (!this.appliedFilters.some(filter => filter.label === "Formation" && filter.value === formation)) {
        this.appliedFilters.push({ label: "Formation", value: formation });
      }
    });

    // Ajouter les semestres sélectionnés
    this.selectedSemestre.forEach((semestre) => {
      console.log(semestre)
      if (!this.appliedFilters.some(filter => filter.label === "Semestre" && filter.value === semestre)) {
        this.appliedFilters.push({ label: "Semestre", value: semestre });
      }
    });
    console.log(this.appliedFilters)
    // Émettre les filtres appliqués
    this.filterChanged.emit(this.appliedFilters);

    this.toggleFilterMenu();
  }

  // Cette méthode permet de réinitialiser les filtres
  resetFilters() {
      this.selectedFormation = [];
      this.selectedSemestre = [];
      this.appliedFilters = [];
      this.filterChanged.emit(this.appliedFilters);
      console.log('Filtres réinitialisés');
  }


  // Supprimer un filtre de la liste des filtres appliqués
  removeFilter(filter: { label: string; value: string | number }) {
    const index = this.appliedFilters.findIndex(
      appliedFilter => appliedFilter.label === filter.label && appliedFilter.value === filter.value
    );

    if (index !== -1) {
      this.appliedFilters.splice(index, 1);
      console.log(this.appliedFilters);
    }

    // Mise à jour des valeurs sélectionnées
    if (filter.label === 'Formation') {
      this.selectedFormation = this.selectedFormation.filter(formation => formation !== filter.value);
    } else if (filter.label === 'Semestre') {
      this.selectedSemestre = this.selectedSemestre.filter(semestre => semestre !== filter.value);
    }

    this.filterChanged.emit(this.appliedFilters);
  }  
}
