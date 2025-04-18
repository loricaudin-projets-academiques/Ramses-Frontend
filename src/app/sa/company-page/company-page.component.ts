import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  Company,
  ContactEmployee,
  StatusCompany,
} from '@sa/models/company-model';
import { OfferContractType, OfferStatus } from '@sa/models/offer-model';
import { CompanyService } from '@sa/services/company.service';
@Component({
  selector: 'app-company-info',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-8" *ngIf="company">
      <!-- Header with back button and company name -->
      <div class="flex items-center mb-6">
        <button
          (click)="goBack()"
          class="mr-4 p-2 rounded-full hover:bg-gray-200 transition-colors"
          aria-label="Retour"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>
        <h1 class="text-3xl font-bold flex-grow">{{ company.name }}</h1>
        <div class="flex space-x-2">
          <span
            *ngIf="company.validated"
            class="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
            >Validé</span
          >
          <span
            *ngIf="company.blacklisted"
            class="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full"
            >Liste noire</span
          >
        </div>
      </div>

      <!-- Company information section -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-xl font-semibold mb-4">Informations de l'entreprise</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p class="mb-2">
              <span class="font-medium text-gray-700">Code NAF:</span>
              {{ company.naf_code }}
            </p>
            <p class="mb-2">
              <span class="font-medium text-gray-700">Adresse:</span>
              {{ company.address }}
            </p>
            <p class="mb-2">
              <span class="font-medium text-gray-700">Statut:</span>
              <span
                [ngClass]="{
                  'text-green-600': company.validated && !company.blacklisted,
                  'text-red-600': company.blacklisted
                }"
              >
                {{ getStatusText() }}
              </span>
            </p>
          </div>
          <div>
            <p class="mb-2">
              <span class="font-medium text-gray-700">Créé le:</span>
              {{ company.created_date | date : 'mediumDate' }}
            </p>
            <p class="mb-2">
              <span class="font-medium text-gray-700"
                >Dernière mise à jour:</span
              >
              {{ company.updated_date | date : 'mediumDate' }}
            </p>
            <p class="mb-2">
              <span class="font-medium text-gray-700">Offres d'emploi:</span>
              {{ company.job_offers.length || 0 }}
            </p>
          </div>
        </div>
      </div>

      <!-- Contacts section -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">Contacts</h2>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Ajouter un contact
          </button>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            (click)="exportContacts()"
          >
            Exporter les contacts
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Nom
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Email
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Téléphone
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Statut
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                *ngFor="let contact of company.contact_employes"
                [ngClass]="{ 'bg-gray-100': contact.archived }"
              >
                <td class="px-6 py-4 whitespace-nowrap">{{ contact.name }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ contact.email }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ contact.phone }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span [ngClass]="getStatusClass(contact)">
                    {{ contact.status === 0 ? 'Actif' : 'Inactif' }}
                    <span *ngIf="contact.archived"> (Archivé)</span>
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  <button class="text-blue-600 hover:text-blue-800 mr-3">
                    Modifier
                  </button>
                  <button class="text-red-600 hover:text-red-800">
                    {{ contact.archived ? 'Restaurer' : 'Archiver' }}
                  </button>
                </td>
              </tr>
              <tr *ngIf="company.contact_employes.length === 0">
                <td colspan="5" class="px-6 py-4 text-center text-gray-500">
                  Aucun contact trouvé
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Job Offers section -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">Offres d'emploi</h2>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Ajouter une offre
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            *ngFor="let offer of company.job_offers"
            class="border rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-semibold text-lg">{{ offer.title }}</h3>
              <span class="text-gray-600 text-sm">{{
                offer.createdAt | date : 'shortDate'
              }}</span>
            </div>
            <p class="text-gray-700 mb-2">{{ offer.description }}</p>
            <p class="text-gray-600">
              <span class="font-medium">Lieu:</span> {{ offer.location }}
            </p>
            <p class="text-gray-600">
              <span class="font-medium">Type de contrat:</span>
              {{ getContractTypeText(offer.contractType) }}
            </p>
            <p class="text-gray-600">
              <span class="font-medium">Statut:</span>
              {{ getOfferStatusText(offer.status) }}
            </p>
          </div>
          <div
            *ngIf="company.job_offers.length === 0"
            class="col-span-2 text-center py-8 text-gray-500"
          >
            Aucune offre d'emploi disponible
          </div>
        </div>
      </div>

      <!-- Comments section -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">Commentaires</h2>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Ajouter un commentaire
          </button>
        </div>

        <div class="space-y-4">
          <div
            *ngFor="let comment of company.company_comment"
            class="border-b pb-4 last:border-b-0"
          >
            <div class="flex justify-between items-start mb-2">
              <div class="font-medium">
                {{ comment.author.firstName }} {{ comment.author.lastName }}
              </div>
              <div class="text-sm text-gray-500">
                {{ comment.created_at | date }}
              </div>
            </div>
            <p class="text-gray-700">{{ comment.content }}</p>
          </div>
          <div
            *ngIf="company.company_comment.length === 0"
            class="text-center py-8 text-gray-500"
          >
            Aucun commentaire disponible
          </div>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div *ngIf="!company" class="container mx-auto px-4 py-8 text-center">
      <div class="animate-pulse">
        <div class="h-8 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
        <div class="h-64 bg-gray-200 rounded mb-4"></div>
        <div class="h-32 bg-gray-200 rounded mb-4"></div>
        <div class="h-32 bg-gray-200 rounded"></div>
      </div>
    </div>
  `,
  styles: [],
})
export class CompanyPageComponent implements OnInit {
  company: Company | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const companyId = params['id'];
      if (companyId) {
        this.companyService.getCompanyById(companyId).subscribe({
          next: (company) => {
            this.company = company;
          }
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/stages/company-list']);
  }

  getStatusText(): string {
    if (this.company) {
      if (this.company.blacklisted) {
        return 'Liste noire';
      } else if (this.company.validated) {
        return 'Validé';
      } else {
        return 'En attente de validation';
      }
    }
    return '';
  }

  getStatusClass(contact: ContactEmployee): string {
    if (contact.archived) {
      return 'text-gray-500';
    } else if (contact.status === StatusCompany.ACTIVE) {
      return 'text-green-600';
    } else {
      return 'text-yellow-600';
    }
  }

  getContractTypeText(type: OfferContractType): string {
    switch (type) {
      case OfferContractType.INTERNSHIP:
        return 'Stage';
      case OfferContractType.APPRENTICESHIP:
        return 'Apprentissage';
      default:
        return 'Inconnu';
    }
  }

  getOfferStatusText(status: OfferStatus): string {
    switch (status) {
      case OfferStatus.OPEN:
        return 'Ouverte';
      case OfferStatus.FILLED:
        return 'Pourvue';
      case OfferStatus.CLOSED:
        return 'Fermée';
      case OfferStatus.CANCELLED:
        return 'Annulée';
      default:
        return 'Inconnue';
    }
  }

  exportContacts(): void {
    if (this.company) {
      this.companyService
        .exportCompanyContacts(this.company.id_company)
        .subscribe((response) => {
          const blob = new Blob([response], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `contacts.csv`;
          a.click();
          window.URL.revokeObjectURL(url);
        });
    }
  }
}
