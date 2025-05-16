import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Semester } from '../semester';
import { SemesterService } from 'app/services/semester/semester.service';

@Component({
  selector: 'app-semesters',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './semesters.component.html',
})
export class SemestersComponent implements OnInit {
  semesters: Semester[] = [];
  loading = false;
  error: string | null = null;
  pageSize = 5;
  currentPage = 1;
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
      private semesterService: SemesterService
  ) {}

  ngOnInit(): void {
    this.loadSemesters();
  }

  loadSemesters(): void {
    this.loading = true;
    this.semesterService.getAll().subscribe({
      next: (data) => {
        this.semesters = data;
        this.loading = false;
        console.log(this.semesters)
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des semestres';
        this.loading = false;
        console.error('Erreur: ', err);
      }
    });
  }

  deleteSemester(id: number): void {
    if(confirm("Etes-vous sûr de vouloir supprimer ce semestre ?")){
      this.semesterService.delete(id).subscribe({
        next: () => {
          this.semesters = this.semesters.filter(s => s.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur : ', err);
        }
      });
    }
  }

  get paginatedData() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.semesters.slice(startIndex, startIndex + this.pageSize);
  }

  nextPage() {
    if (this.currentPage * this.pageSize < this.semesters.length) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  
  getPaginationText(): string {
    if (this.semesters.length === 0) {
      return "0 année";
    }
    if (this.semesters.length === 1) {
      return "1 année";
    }
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage * this.pageSize, this.semesters.length);
    return `${start} à ${end} sur ${this.semesters.length} semestres`;
  }

  sortBy(): void{
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.sortSemesters();
  }

  sortSemesters(): void {
    this.semesters.sort((elem1, elem2) => {
      let value1 = 0;
      let value2 = 0

      value1 = elem1.semesterNumber;
      value2 = elem2.semesterNumber;
  
      if(value1 < value2) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      if (value1 > value2) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    })
  }
}
