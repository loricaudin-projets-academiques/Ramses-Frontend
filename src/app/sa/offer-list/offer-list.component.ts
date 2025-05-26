import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Offre, OfferStatus, OfferContractType } from '@sa/models/offer-model';
import { OffreService } from '@sa/services/offre.service';
import { CompanyService } from '@sa/services/company.service';

interface CreateOffreDto {
  title: string;
  description: string;
  company_id: string;
  location: string;
  contractType: OfferContractType;
  startDate: Date;
  duration: number;
  status: OfferStatus;
}

interface Company {
  id_company: string;
  name: string;
}

@Component({
  selector: 'app-offer-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-row justify-between">
        <h1 class="text-3xl font-bold mb-6">Offres d'emploi</h1>
        <button 
            class="flex flex-row h-fit px-3 py-1 border rounded-full bg-blue-600 text-white hover:bg-blue-700"
            (click)="openCreateModal()">
            Ajouter une offre
        </button>
      </div>
      <div class="mb-6">
        <input
          type="text"
          placeholder="Chercher une offre..."
          class="w-full md:w-1/3 p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          (input)="filterOffers($event)"
        />
      </div>

      <!-- Offers Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          *ngFor="let offer of filteredOffers"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
        >
          <div class="p-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-semibold">{{ offer.title }}</h2>
              <div class="flex space-x-2">
                <span
                  *ngIf="offer.status === 'OPEN'"
                  class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                  >Ouvert</span
                >
                <span
                  *ngIf="offer.status === 'CLOSED'"
                  class="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full"
                  >Fermé</span
                >
                <span
                  *ngIf="offer.status === 'CANCELLED'"
                  class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
                  >Annulé</span
                >
              </div>
            </div>

            <div class="mb-4 text-sm text-gray-600">
              <p>
                <span class="font-medium">Entreprise:</span>
                {{ offer.company }}
              </p>
              <p>
                <span class="font-medium">Lieu:</span> {{ offer.location }}
              </p>
              <p>
                <span class="font-medium">Type de contrat:</span>
                {{ offer.contractType === 'INTERNSHIP' ? 'Stage' : 'Apprentissage' }}
              </p>
              <p>
                <span class="font-medium">Description:</span>
                {{ offer.description }}
              </p>
              <p>
                <span class="font-medium">Date de début:</span>
                {{ offer.startDate | date }}
              </p>
              <p>
                <span class="font-medium">Durée:</span>
                {{ offer.duration }} mois
              </p>
            </div>

            <div
              class="pt-4 border-t border-gray-200 flex justify-between items-center"
            >
              <span class="text-sm text-gray-500"
                >Création: {{ offer.createdAt | date }}</span
              >
            </div>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div *ngIf="filteredOffers.length === 0" class="text-center py-12">
        <p class="text-xl text-gray-500">Pas d'offres trouvées</p>
      </div>

      <div
        *ngIf="showCreateModal"
        class="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50"
      >
        <div class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
          <div class="flex justify-between items-center border-b p-4">
            <h3 class="text-xl font-semibold">
              Ajouter une nouvelle offre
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
            <form [formGroup]="offerForm" (ngSubmit)="submitOffer()">
              <div class="mb-4">
                <label
                  for="title"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Titre de l'offre</label
                >
                <input
                  type="text"
                  id="title"
                  formControlName="title"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Titre de l'offre"
                />
                <div
                  *ngIf="
                    offerForm.get('title')?.invalid &&
                    offerForm.get('title')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  Le titre de l'offre est requis
                </div>
              </div>

              <div class="mb-4">
                <label
                  for="company_id"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Entreprise</label
                >
                <select
                  id="company_id"
                  formControlName="company_id"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner une entreprise</option>
                  <option *ngFor="let company of companies" [value]="company.id_company">
                    {{ company.name }}
                  </option>
                </select>
                <div
                  *ngIf="
                    offerForm.get('company_id')?.invalid &&
                    offerForm.get('company_id')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  L'entreprise est requise
                </div>
              </div>

              <div class="mb-4">
                <label
                  for="location"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Lieu</label
                >
                <input
                  type="text"
                  id="location"
                  formControlName="location"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Lieu de l'offre"
                />
                <div
                  *ngIf="
                    offerForm.get('location')?.invalid &&
                    offerForm.get('location')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  Le lieu est requis
                </div>
              </div>

              <div class="mb-4">
                <label
                  for="description"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Description</label
                >
                <textarea
                  id="description"
                  formControlName="description"
                  rows="3"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Description de l'offre"
                ></textarea>
                <div
                  *ngIf="
                    offerForm.get('description')?.invalid &&
                    offerForm.get('description')?.touched
                  "
                  class="text-red-500 text-sm mt-1"
                >
                  La description est requise
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    for="contractType"
                    class="block text-sm font-medium text-gray-700 mb-1"
                    >Type de contrat</label
                  >
                  <select
                    id="contractType"
                    formControlName="contractType"
                    class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option [ngValue]="'INTERNSHIP'">Stage</option>
                    <option [ngValue]="'APPRENTICESHIP'">Apprentissage</option>
                  </select>
                </div>

                <div>
                  <label
                    for="duration"
                    class="block text-sm font-medium text-gray-700 mb-1"
                    >Durée (mois)</label
                  >
                  <input
                    type="number"
                    id="duration"
                    formControlName="duration"
                    class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="1"
                  />
                </div>
              </div>

              <div class="mb-4">
                <label
                  for="startDate"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Date de début</label
                >
                <input
                  type="date"
                  id="startDate"
                  formControlName="startDate"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div class="mb-4">
                <label
                  for="status"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Statut</label
                >
                <select
                  id="status"
                  formControlName="status"
                  class="w-full p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option [ngValue]="'OPEN'">Ouvert</option>
                  <option [ngValue]="'CLOSED'">Fermé</option>
                  <option [ngValue]="'CANCELED'">Annulé</option>
                </select>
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
                  [disabled]="offerForm.invalid || isSubmitting"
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
export class OfferListComponent implements OnInit {
  offers: Offre[] = [];
  filteredOffers: Offre[] = [];
  companies: Company[] = []; // Nouvelle propriété pour stocker les entreprises
  searchTerm = '';
  showCreateModal = false;
  offerForm!: FormGroup;
  isSubmitting = false;

  constructor(
    private offreService: OffreService,
    private companyService: CompanyService, // Ajout du service CompanyService
    private fb: FormBuilder
  ) {}

  initForm(): void {
    this.offerForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      company_id: ['', Validators.required], // Modifié de 'company' à 'company_id'
      location: ['', Validators.required],
      contractType: ['INTERNSHIP', Validators.required],
      startDate: [new Date(), Validators.required],
      duration: [6, [Validators.required, Validators.min(1)]],
      status: ['OPEN', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOffers();
    this.loadCompanies(); // Nouvelle méthode pour charger les entreprises
    this.initForm();
  }

  // Nouvelle méthode pour charger les entreprises
  loadCompanies(): void {
    this.companyService.getAllCompanies().subscribe({
      next: (companies) => {
        this.companies = companies;
      },
      error: (error) => {
        console.error('Error loading companies:', error);
      },
    });
  }

  // Mise à jour de la méthode pour réinitialiser le formulaire
  openCreateModal(): void {
    this.showCreateModal = true;
    this.offerForm.reset({
      title: '',
      description: '',
      company_id: '', // Modifié de 'company' à 'company_id'
      location: '',
      contractType: 'INTERNSHIP',
      startDate: new Date(),
      duration: 6,
      status: 'OPEN',
    });
  }

  // Mise à jour de la méthode de soumission
  submitOffer(): void {
    if (this.offerForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const formValues = this.offerForm.value;
    
    // Création du payload avec date formatée correctement
    const offerData: CreateOffreDto = {
      ...formValues,
      startDate: formValues.startDate ? new Date(formValues.startDate + 'T00:00:00Z').toISOString() : new Date().toISOString(),
    };

    this.offreService.createOffer(offerData).subscribe({
      next: (newOffer) => {
        // Récupérer les détails de la compagnie pour l'affichage
        const company = this.companies.find(c => c.id_company === offerData.company_id);
        
        // Normaliser l'offre avec les bonnes structures
        const normalizedOffer = {
          ...newOffer,
          title: String(newOffer.title),
          description: String(newOffer.description),
          company: company || { name: 'Entreprise inconnue' },
          location: String(newOffer.location),
        };
        
        this.offers.unshift(normalizedOffer as any);
        this.filteredOffers = [...this.offers];
        this.closeCreateModal();
        this.isSubmitting = false;
      },
      error: (error) => {
        console.error('Error creating offer:', error);
        this.isSubmitting = false;
      },
    });
  }

  filterOffers(event: Event): void {
    const target = event.target as HTMLInputElement;
    const searchTerm = target.value.toLowerCase();
    this.searchTerm = searchTerm;

    if (!searchTerm) {
      this.filteredOffers = [...this.offers];
      return;
    }

    this.filteredOffers = this.offers.filter(
      (offer) =>
        offer.title.toLowerCase().includes(searchTerm) ||
        offer.company.name.toLowerCase().includes(searchTerm) ||
        offer.location.toLowerCase().includes(searchTerm) ||
        offer.description.toLowerCase().includes(searchTerm)
    );
  }

  loadOffers(): void {
    this.offreService.getAllOffres().subscribe({
      next: (offers) => {
        this.offers = offers;
        this.filteredOffers = [...offers];
      },
      error: (error) => {
        console.error('Error loading offers:', error);
      },
    });
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }
}