import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaquetteService } from '../../service/maquette.service';
import { MaquetteFiltreComponent } from "../maquette-filtre/maquette-filtre.component";
import { YearService } from 'app/services/year/year.service';
import { Year } from 'app/features/year/year';
import { SemesterService } from 'app/services/semester/semester.service';
import { Maquette } from '../../models/maquette.model';
import { Semester } from 'app/features/semester/semester';
import { ExcelImportService } from 'app/services/excelImport/excel-import.service';

@Component({
  selector: 'app-maquette-list',
  templateUrl: './maquette-list.component.html',
  styleUrls: [],
  standalone: true,
  imports: [CommonModule, RouterModule, MaquetteFiltreComponent]
})
export class MaquetteListComponent implements OnInit {
  maquettes: Maquette[] = [];
  years: { maquette_id: number, year: Year }[] = [];
  allYears: Year[] = [];
  semesters: { maquette_id: number, semester: Semester }[] = [];
  allSemesters: Semester[] = [];
  filteredMaquettes: Maquette[] = [];
  loading = false;
  error: string | null = null;

  constructor(private excelService: ExcelImportService, private maquetteService: MaquetteService, private yearService: YearService, private semesterService: SemesterService) {}

  ngOnInit(): void {
    this.loadAllYears();
    this.loadAllSemesters();
    this.loadMaquettes();
  }

  onDownloadModel(): void {
    const formattedYears: string[] = this.allYears.map(y => {
      const start = new Date(y.startYear).getFullYear();
      const end = new Date(y.endYear).getFullYear();
      return `${start}-${end}`;
    });

    const formattedSemester: string[] = this.allSemesters.map(s => {
      return `Semestre ${s.semesterNumber}`;
    })

    this.excelService.exportModel(formattedYears, formattedSemester);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];

    this.excelService.parseExcelFile(file);
    this.excelService.data$.subscribe((maquettes: Maquette[]) => {
      for (const m of maquettes) {
        console.log(m);
        this.maquetteService.create(m).subscribe({
          next: () => this.loadMaquettes(),
          error: (err) => {
            console.error('Erreur à la création de maquette :', err);
            this.error = 'Erreur lors de l’importation des maquettes.';
          }
        });
      }
    });
  }

  loadMaquettes(): void {
    this.loading = true;
    this.maquetteService.getAll().subscribe({
      next: (data) => {
        this.maquettes = data;
        this.filteredMaquettes = data;
        this.loadYears();
        this.loadSemesters();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des maquettes';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  loadAllYears(): void {
    this.yearService.getAll().subscribe({
      next: (data) => {
        this.allYears = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des années';
        this.loading = false;
        console.error('Erreur:', err);
      }
    })
  }

  loadAllSemesters(): void {
    this.semesterService.getAll().subscribe({
      next: (data) => {
        this.allSemesters = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des semestres';
        this.loading = false;
        console.error("Erreur:", err);
      }
    });
  }
  
  loadYears(): void {
    this.years = [];
    this.maquettes.map((maquette) => {
      this.yearService.getOne(maquette.annee_id).subscribe({
        next: (data) => {
          this.years.push({
            maquette_id: maquette.id,
            year: data,
          })        
        },
        error: (err) => {
          this.error = 'Erreur lors du chargement de l\'année';
          console.error('Erreur : ', err);
        }
      })
    })
  }

  loadSemesters(): void {
    this.semesters = [];
    this.maquettes.map((maquette) => {
      this.semesterService.getOne(maquette.semestre_id).subscribe({
        next: (data) => {
          this.semesters.push({
            maquette_id: maquette.id,
            semester: data,
          })        
        },
        error: (err) => {
          this.error = 'Erreur lors du chargement du semestre';
          console.error('Erreur : ', err);
        }
      })
    })
  }

  // Filtrer les maquettes en fonction des filtres sélectionnés
  onFilterChanged(filters: { label: string, value: string | number, id: number | string }[]) {
    const selectedFormations = filters.filter(filter => filter.label === "Formation").map(filter => filter.id);
    const selectedSemesters = filters.filter(filter => filter.label === "Semestre").map(filter => filter.id);
  
    // Traitement de la liste de maquettes en fonction des filtres
    this.filteredMaquettes = this.maquettes.filter(maquette => {
      
      console.log(selectedSemesters)
      const matchFormation = selectedFormations.length > 0
        ? selectedFormations.includes(maquette.formation)
        : true;
  
        const matchSemestre = selectedSemesters.length > 0
        ? selectedSemesters.includes(maquette.semestre_id)
        : true;
      
      return matchFormation && matchSemestre;
    });
  
    console.log(this.filteredMaquettes);
  }

  deleteMaquette(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette maquette ?')) {
      this.maquetteService.delete(id).subscribe({
        next: () => {
          this.maquettes = this.maquettes.filter(m => m.id !== id);
          
          this.loadAllYears();
          this.loadAllSemesters();
          this.loadMaquettes();
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }

  getYearByMaquetteId(maquetteId: number): { year: Year } | undefined {
    return this.years?.find(year => year.maquette_id === maquetteId);
  }

  getSemesterByMaquetteId(maquetteId: number): { semester: Semester } | undefined {
    return this.semesters?.find(semester => semester.maquette_id === maquetteId);
  }

  async downloadData() :Promise<void> {
    try{
      await this.excelService.exportMaquettesToExcel(this.filteredMaquettes);
    } catch (err) {
      console.error("Erreur lors de l'export Excel :", err);
    }
  }
}