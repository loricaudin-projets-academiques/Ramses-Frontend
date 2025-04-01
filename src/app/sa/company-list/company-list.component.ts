import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Company } from '@sa/models/company-model';
import { getMockCompanies } from '@sa/mockdata.service';
@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6">Entreprises</h1>
      
      <div class="mb-6">
        <input 
          type="text" 
          placeholder="Chercher une entreprise..." 
          class="w-full md:w-1/3 p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          (input)="filterCompanies($event)"
        />
      </div>
      
      <!-- Company Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          *ngFor="let company of filteredCompanies" 
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
        >
          <div class="p-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-semibold">{{ company.name }}</h2>
              <div class="flex space-x-2">
                <span *ngIf="company.validated" class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Valide</span>
                <span *ngIf="company.blacklisted" class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Blacklisté</span>
              </div>
            </div>
            
            <div class="mb-4 text-sm text-gray-600">
              <p><span class="font-medium">Code NAF:</span> {{ company.naf_code }}</p>
              <p><span class="font-medium">Adresse:</span> {{ company.address }}</p>
              <p><span class="font-medium">Offres d'emplois:</span> {{ company.job_offers.length || 0 }}</p>
              <p><span class="font-medium">Contacts:</span> {{ company.contact_employes.length || 0 }}</p>
            </div>
            
            <div class="pt-4 border-t border-gray-200 flex justify-between items-center">
              <span class="text-sm text-gray-500">Création: {{ company.created_date | date }}</span>
              <a 
                [routerLink]="['/stages/company-info', company.id]" 
                class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-300"
              >
                Plus de détails
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Empty state -->
      <div *ngIf="filteredCompanies.length === 0" class="text-center py-12">
        <p class="text-xl text-gray-500">Pas d'entreprises trouvés</p>
      </div>
    </div>
  `,
  styles: []
})
export class CompanyListComponent implements OnInit {
  companies: Company[] = [];
  filteredCompanies: Company[] = [];
  searchTerm = '';


  ngOnInit(): void {
    this.companies = getMockCompanies();
    this.filteredCompanies = [...this.companies];
  }

  filterCompanies(event: Event): void {
    const target = event.target as HTMLInputElement;
    const searchTerm = target.value.toLowerCase();
    this.searchTerm = searchTerm;
    
    if (!searchTerm) {
      this.filteredCompanies = [...this.companies];
      return;
    }
    
    this.filteredCompanies = this.companies.filter(company => 
      company.name.toLowerCase().includes(searchTerm) || 
      company.naf_code.toLowerCase().includes(searchTerm) ||
      company.address.toLowerCase().includes(searchTerm)
    );
  }
};