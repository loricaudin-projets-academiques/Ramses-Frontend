import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Company } from '@sa/models/company-model';
import { CompanyService } from '@sa/services/company.service';

interface CreateCompanyDto {
  name: string;
  address: string;
  naf_code: string;
  validated: boolean;
  blacklisted: boolean;
}

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-row justify-between">
        <h1 class="text-3xl font-bold mb-6">Entreprises</h1>
        <button
          class="flex flex-row h-fit px-3 py-1 border rounded-full bg-white" 
          (click)="exportContacts()"
        
        >
          Exporter les contacts
        </button>
        <button 
            class="flex flex-row h-fit px-3 py-1 border rounded-full bg-blue-600 text-white hover:bg-blue-700"
            (click)="openCreateModal()">
            Ajouter une entreprise
        </button>
        <button class="flex flex-row h-fit px-3 py-1 border rounded-full bg-white" 
          (click)="test()"
        >Test</button>
      </div>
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
                <span
                  *ngIf="company.validated"
                  class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                  >Valide</span
                >
                <span
                  *ngIf="!company.validated"
                  class="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full"
                  >En attente de validation</span
                >
                <span
                  *ngIf="company.blacklisted"
                  class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
                  >Blacklisté</span
                >
              </div>
            </div>

            <div class="mb-4 text-sm text-gray-600">
              <p>
                <span class="font-medium">Code NAF:</span>
                {{ company.naf_code }}
              </p>
              <p>
                <span class="font-medium">Adresse:</span> {{ company.address }}
              </p>
              <p>
                <span class="font-medium">Offres d'emplois:</span>
                {{ company.job_offers.length || 0 }}
              </p>
              <p>
                <span class="font-medium">Contacts:</span>
                {{ company.contact_employes.length || 0 }}
              </p>
            </div>

            <div
              class="pt-4 border-t border-gray-200 flex justify-between items-center"
            >
              <span class="text-sm text-gray-500"
                >Création: {{ company.created_date | date }}</span
              >
              <a
                [routerLink]="['/stages/company-info', company.id_company]"
                class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-300 cursor-pointer"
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

      <div
        *ngIf="showCreateModal"
        class="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50"
      >
        <div class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
          <div class="flex justify-between items-center border-b p-4">
            <h3 class="text-xl font-semibold">
              Ajouter une nouvelle entreprise
            </h3>
            <button
              class="text-gray-500 hover:text-gray-700"
              (click)="closeCreateModal()"
            >
              <svg
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          <div class="p-4">
            <form [formGroup]="companyForm" (ngSubmit)="submitCompany()">
              <div class="mb-4">
                <label
                  for="name"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Nom de l'entreprise</label
                >
                <input
                  type="text"
                  id="name"
                  formControlName="name"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nom de l'entreprise"
                />
                <div
                  *ngIf="
                    companyForm.get('name')?.invalid &&
                    companyForm.get('name')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  Le nom de l'entreprise est requis
                </div>
              </div>

              <div class="mb-4">
                <label
                  for="address"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Adresse</label
                >
                <input
                  type="text"
                  id="address"
                  formControlName="address"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Adresse complète"
                />
                <div
                  *ngIf="
                    companyForm.get('address')?.invalid &&
                    companyForm.get('address')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  L'adresse est requise
                </div>
              </div>

              <div class="mb-4">
                <label
                  for="naf_code"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Code NAF</label
                >
                <input
                  type="text"
                  id="naf_code"
                  formControlName="naf_code"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Code NAF"
                />
                <div
                  *ngIf="
                    companyForm.get('naf_code')?.invalid &&
                    companyForm.get('naf_code')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  Le code NAF est requis
                </div>
              </div>

              <div class="mb-4 flex space-x-4">
                <div class="flex items-center">
                  <input
                    type="checkbox"
                    id="validated"
                    formControlName="validated"
                    class="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label
                    for="validated"
                    class="ml-2 block text-sm text-gray-700"
                    >Validée</label
                  >
                </div>

                <div class="flex items-center">
                  <input
                    type="checkbox"
                    id="blacklisted"
                    formControlName="blacklisted"
                    class="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label
                    for="blacklisted"
                    class="ml-2 block text-sm text-gray-700"
                    >Blacklistée</label
                  >
                </div>
              </div>

              <div class="flex justify-end space-x-2 mt-6">
                <button
                  type="button"
                  class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
                  (click)="closeCreateModal()"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  [disabled]="companyForm.invalid || isSubmitting"
                  class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {{ isSubmitting ? 'Création...' : 'Créer' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class CompanyListComponent implements OnInit {
  companies: Company[] = [];
  filteredCompanies: Company[] = [];
  searchTerm = '';
  showCreateModal = false;
  companyForm!: FormGroup;
  isSubmitting = false;

  constructor(
    private companyService: CompanyService,
    private fb: FormBuilder
  ) {}

  initForm(): void {
    this.companyForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      naf_code: ['', Validators.required],
      validated: [false],
      blacklisted: [false],
    });
  }

  ngOnInit(): void {
    this.loadCompanies();
    this.initForm();
  }

  loadCompanies(): void {
    this.companyService.getAllCompanies().subscribe({
      next: (companies) => {
        this.companies = companies;
        this.filteredCompanies = [...companies];
      },
      error: (error) => {
        console.error('Error loading companies:', error);
      },
    });
  }

  filterCompanies(event: Event): void {
    const target = event.target as HTMLInputElement;
    const searchTerm = target.value.toLowerCase();
    this.searchTerm = searchTerm;

    if (!searchTerm) {
      this.filteredCompanies = [...this.companies];
      return;
    }

    this.filteredCompanies = this.companies.filter(
      (company) =>
        company.name.toLowerCase().includes(searchTerm) ||
        company.naf_code.toLowerCase().includes(searchTerm) ||
        company.address.toLowerCase().includes(searchTerm)
    );
  }

  exportContacts(): void {
    this.companyService.exportAllCompanyContacts().subscribe({
      next: (response) => {
        const blob = new Blob([response], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'contacts.csv';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error exporting contacts:', error);
      }
    });
  }

  test(): void {
    this.companyService.getCompanySkibidi().subscribe({
      next: (response) => {
        console.log('Test response:', response);
      },
      error: (error) => {
        console.error('Error during test:', error);
      }
    });
  }

  openCreateModal(): void {
    this.showCreateModal = true;
    this.companyForm.reset({
      name: '',
      address: '',
      naf_code: '',
      validated: false,
      blacklisted: false,
    });
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  submitCompany(): void {
    if (this.companyForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const companyData: CreateCompanyDto = this.companyForm.value;

    this.companyService.createCompany(companyData).subscribe({
      next: (newCompany) => {
        this.companies.unshift(newCompany);
        this.filteredCompanies = [...this.companies];
        this.closeCreateModal();
        this.isSubmitting = false;
      },
      error: (error) => {
        console.error('Error creating company:', error);
        this.isSubmitting = false;
      },
    });
  }
}
