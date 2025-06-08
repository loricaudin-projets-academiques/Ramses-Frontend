import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Year } from '../year';
import { YearService } from 'app/services/year/year.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-years',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './years.component.html',
})
export class YearsComponent implements OnInit {
  years: Year[] = [];
  loading = false;
  error: string | null = null;
  pageSize = 5;
  currentPage = 1;
  sortColumn = 'startYear';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
    private yearService: YearService
  ) {}

  ngOnInit(): void {
    this.loadAllYears();
  }

  loadAllYears(): void {
    this.loading = true;
    this.yearService.getAll().subscribe({
      next: (data) => {
        this.years = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des années';
        this.loading = false;
        console.error('Erreur: ', err);
      }
    });
  }

  deleteYear(id: number): void {
    if(confirm("Etes-vous sûr de vouloir supprimer cette année ?")){
      this.yearService.delete(id).subscribe({
        next: () => {
          this.years = this.years.filter(y => y.id !== id);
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
    return this.years.slice(startIndex, startIndex + this.pageSize);
  }

  nextPage() {
    if (this.currentPage * this.pageSize < this.years.length) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  getPaginationText(): string {
    if (this.years.length === 0) {
      return "0 année";
    }
    if (this.years.length === 1) {
      return "1 année";
    }
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage * this.pageSize, this.years.length);
    return `${start} à ${end} sur ${this.years.length} années`;
  }
  
  sortBy(column: string): void{
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.sortYears();
  }

  sortYears(): void {
    this.years.sort((elem1, elem2) => {
      let value1 = 0;
      let value2 = 0
      
      if(this.sortColumn === "startYear") {
        value1 = new Date(elem1.startYear).getFullYear();
        value2 = new Date(elem2.startYear).getFullYear();
      } else if (this.sortColumn === "endYear") {
        value1 = new Date(elem1.startYear).getFullYear();
        value2 = new Date(elem2.startYear).getFullYear();
      } else {
        
        value1 = elem1.id;
        value2 = elem2.id;
      }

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
