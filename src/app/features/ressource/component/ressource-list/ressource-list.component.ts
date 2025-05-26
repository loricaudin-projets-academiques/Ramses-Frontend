import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Ressource } from '../../models/ressource.model';
import { RessourceService } from '../../service/ressource.service';
import { MaquetteService } from '../../../maquette/service/maquette.service';
import { Maquette } from '../../../maquette/models/maquette.model';
import { MaquetteListComponent } from '../../../maquette/component/maquette-list/maquette-list.component';
import { RessourceFiltreComponent } from "../ressource-filtre/ressource-filtre.component";
import { Semester } from 'app/features/semester/semester';
import { SemesterService } from 'app/services/semester/semester.service';
import { firstValueFrom } from 'rxjs';
import { ExcelImportService } from 'app/services/excelImport/excel-import.service';


@Component({
  selector: 'app-ressource-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MaquetteListComponent, RessourceFiltreComponent],
  templateUrl: './ressource-list.component.html',
  styleUrls: []
})
export class RessourceListComponent implements OnInit {
  ressources: Ressource[] = [];  
  filteredRessources: Ressource[] = [];
  maquettes: Maquette[] = [];
  maquette: Maquette | null = null;
  semester: Semester | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private ressourceService: RessourceService,
    private maquetteService: MaquetteService,
    private semesterService: SemesterService,
    private excelService: ExcelImportService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadMaquettes();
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

  async loadSemester(id: number): Promise<Semester> {
    try {
      const semester = await firstValueFrom(this.semesterService.getOne(id));
      return semester;
    } catch (err) {
      this.error = 'Erreur lors du chargement du semestre';
      console.error('Erreur :', err);
      throw err;
    }
  }


  loadAllRessources(): void {
    this.loading = true;
    this.ressourceService.getAll().subscribe({
      next: (data) => {
        this.ressources = data;
        this.filteredRessources = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  loadMaquettes(): void {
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

  // Filtrer les maquettes en fonction des filtres sélectionnés
  onFilterChanged(filters: { label: string, value: string | number | Maquette | Semester}[]): void {
    // Extraire les filtres pour la formation et le semestre
    const selectedFormations: Maquette[] = filters.filter(filter => filter.label === "Formation").map(filter => filter.value as Maquette);
    const selectedSemesters: Semester[] = filters.filter(filter => filter.label === "Semestre").map(filter => filter.value as Semester);

    // Filtrer les ressources en fonction des filtres
    this.filteredRessources = this.ressources.filter(ressource => {
      // Vérification des filtres de formation
      const matchFormation = selectedFormations.length > 0
      ? selectedFormations.some(formation => ressource.maquette?.id === formation.id)
      : true;

      // Vérification des filtres de semestre
      const matchSemestre = selectedSemesters.length > 0
        ? selectedSemesters.some(semester => ressource.maquette?.semestre_id === semester.id)
        : true;

      return matchFormation && matchSemestre;
    });

    console.log(this.filteredRessources); // Afficher les ressources filtrées
  }

  deleteRessource(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      this.ressourceService.delete(id).subscribe({
        next: () => {
          this.ressources = this.ressources.filter(r => r.id !== id);
 
          this.loadMaquettes();
          this.loadAllRessources();
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }

  async onDownloadModel(): Promise<void> {
    const formattedMaquettes: string[] = await Promise.all(
      this.maquettes.map(async maquette => {
        try {
          const semester = await this.loadSemester(maquette.semestre_id);
          return `${maquette.formation}; S${semester.semesterNumber}`;
        } catch (err) {
          console.log("Erreur : ", err);
          return `${maquette.formation}, Semestre inconnu`;
        }
      })
    );

    this.excelService.exportModelRessources(formattedMaquettes);
  }
   onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    
    this.excelService.parseExcelFileRessource(file);
    this.excelService.dataRessource$.subscribe((ressources: Ressource[]) => {
      for (const r of ressources) {
        this.ressourceService.create(r).subscribe({
          next: () => this.loadAllRessources(),
          error: (err) => {
            console.error('Erreur à la création de ressource :', err);
            this.error = 'Erreur lors de l’importation des ressources.';
          }
        });
      }
    });
  }
  
  async downloadData(): Promise<void> {
    try{
      await this.excelService.exportRessourcesToExcel(this.filteredRessources);
    } catch (err) {
      console.error("Erreur lors de l'export Excel :", err);
    }
  }
}