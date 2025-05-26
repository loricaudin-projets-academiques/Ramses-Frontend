import { Component, contentChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import {
  Company,
  ContactEmployee,
  StatusCompany,
} from '@sa/models/company-model';
import { OfferContractType, OfferStatus } from '@sa/models/offer-model';
import { CompanyService } from '@sa/services/company.service';
import { CompanyCommentService } from '@sa/services/company-comment.service';
import { OffreService } from '@sa/services/offre.service';
import { UserService } from 'app/features/users/services/user.service';
import { Offre } from '@sa/models/offer-model';

@Component({
  selector: 'app-company-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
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
        <div class="mt-4 flex space-x-3">
          <button
            (click)="toggleValidated()"
            class="px-4 py-2 rounded font-medium"
            [ngClass]="
              company.validated
                ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            "
          >
            {{
              company.validated
                ? 'Retirer la validation'
                : 'Valider lentreprise'
            }}
          </button>
          <button
            (click)="toggleBlacklisted()"
            class="px-4 py-2 rounded font-medium"
            [ngClass]="
              company.blacklisted
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-red-500 hover:bg-red-600 text-white'
            "
          >
            {{
              company.blacklisted ? 'Retirer de la liste noire' : 'Blacklister'
            }}
          </button>
        </div>
      </div>

      <!-- Contacts section -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">Contacts</h2>
          <button
            (click)="openContactModal()"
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
                    {{ contact.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  <button
                    class="text-blue-600 hover:text-blue-800 mr-3"
                    (click)="openContactModal(contact)"
                  >
                    Modifier
                  </button>
                  <button
                    class="text-red-600 hover:text-red-800"
                    (click)="toggleArchive(contact)"
                  >
                    {{ contact.archived ? 'Restaurer' : 'Archiver' }}
                  </button>
                  <button
                    class="text-red-600 hover:text-red-800 ml-3"
                    (click)="deleteContact(contact)"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
              <tr *ngIf="!company.contact_employes?.length">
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
            (click)="openOfferModal()"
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
              <div class="flex space-x-2">
                <button
                  class="text-blue-600 hover:text-blue-800"
                  (click)="openOfferModal(offer)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  class="text-red-600 hover:text-red-800"
                  (click)="deleteOffer(offer)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <p class="text-gray-700 mb-2">{{ offer.description }}</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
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
              <p class="text-gray-600">
                <span class="font-medium">Date de début:</span>
                {{ offer.startDate | date : 'dd/MM/yyyy' }}
              </p>
              <p class="text-gray-600">
                <span class="font-medium">Durée:</span>
                {{ offer.duration }} semaines
              </p>
            </div>
          </div>
          <div
            *ngIf="!company.job_offers?.length"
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
            (click)="openCommentModal()"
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
            <div class="flex flex-col items-start mb-2">
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-500">
                  {{ comment.created_at | date }}
                </span>
                <button
                  class="text-blue-600 hover:text-blue-800"
                  (click)="openCommentModal(comment)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    class="w-4 h-4"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  class="text-red-600 hover:text-red-800"
                  (click)="deleteComment(comment)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    class="w-4 h-4"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
              <p class="text-gray-700">{{ comment.content }}</p>
            </div>
          </div>
          <div
            *ngIf="!company.company_comment?.length"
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

    <!-- Contact Modal -->
    <div
      *ngIf="showContactModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">
            {{ editingContact ? 'Modifier le contact' : 'Ajouter un contact' }}
          </h3>
          <button
            (click)="closeContactModal()"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <form [formGroup]="contactForm" (ngSubmit)="saveContact()">
          <div class="mb-4">
            <label for="name" class="block text-gray-700 font-medium mb-2"
              >Nom</label
            >
            <input
              type="text"
              id="name"
              formControlName="name"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nom complet"
            />
            <div
              *ngIf="
                contactForm.get('name')?.invalid &&
                contactForm.get('name')?.touched
              "
              class="text-red-500 mt-1"
            >
              Le nom est requis
            </div>
          </div>
          <div class="mb-4">
            <label for="email" class="block text-gray-700 font-medium mb-2"
              >Email</label
            >
            <input
              type="email"
              id="email"
              formControlName="email"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Email"
            />
            <div
              *ngIf="
                contactForm.get('email')?.invalid &&
                contactForm.get('email')?.touched
              "
              class="text-red-500 mt-1"
            >
              Email invalide
            </div>
          </div>
          <div class="mb-4">
            <label for="phone" class="block text-gray-700 font-medium mb-2"
              >Téléphone</label
            >
            <input
              type="tel"
              id="phone"
              formControlName="phone"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Téléphone"
            />
          </div>
          <div class="mb-4">
            <label for="status" class="block text-gray-700 font-medium mb-2"
              >Statut</label
            >
            <select
              id="status"
              formControlName="status"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option [ngValue]="StatusCompany.RH">RH</option>
              <option [ngValue]="StatusCompany.EMPLOYEE">Employé</option>
              <option [ngValue]="StatusCompany.CTO">CTO</option>
              <option [ngValue]="StatusCompany.DIRECTOR">DIRECTOR</option>
            </select>
          </div>
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              (click)="closeContactModal()"
              class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              type="submit"
              [disabled]="contactForm.invalid"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
            >
              {{ editingContact ? 'Mettre à jour' : 'Ajouter' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Comment Modal -->
    <div
      *ngIf="showCommentModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">
            {{
              editingComment
                ? 'Modifier le commentaire'
                : 'Ajouter un commentaire'
            }}
          </h3>
          <button
            (click)="closeCommentModal()"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <form [formGroup]="commentForm" (ngSubmit)="saveComment()">
          <div class="mb-4">
            <label for="content" class="block text-gray-700 font-medium mb-2"
              >Commentaire</label
            >
            <textarea
              id="content"
              formControlName="content"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="5"
              placeholder="Votre commentaire"
            ></textarea>
            <div
              *ngIf="
                commentForm.get('content')?.invalid &&
                commentForm.get('content')?.touched
              "
              class="text-red-500 mt-1"
            >
              Le commentaire est requis
            </div>
          </div>
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              (click)="closeCommentModal()"
              class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              type="submit"
              [disabled]="commentForm.invalid"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
            >
              {{ editingComment ? 'Mettre à jour' : 'Ajouter' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Offer Modal -->
    <div
      *ngIf="showOfferModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">Ajouter une offre</h3>
          <button
            (click)="closeOfferModal()"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <form [formGroup]="offerForm" (ngSubmit)="saveOffer()">
          <div class="mb-4">
            <label for="title" class="block text-gray-700 font-medium mb-2"
              >Titre</label
            >
            <input
              type="text"
              id="title"
              formControlName="title"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Titre de l'offre"
            />
            <div
              *ngIf="
                offerForm.get('title')?.invalid &&
                offerForm.get('title')?.touched
              "
              class="text-red-500 mt-1"
            >
              Le titre est requis
            </div>
          </div>
          <div class="mb-4">
            <label
              for="description"
              class="block text-gray-700 font-medium mb-2"
              >Description</label
            >
            <textarea
              id="description"
              formControlName="description"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Description de l'offre"
            ></textarea>
            <div
              *ngIf="
                offerForm.get('description')?.invalid &&
                offerForm.get('description')?.touched
              "
              class="text-red-500 mt-1"
            >
              La description est requise
            </div>
          </div>
          <div class="mb-4">
            <label for="location" class="block text-gray-700 font-medium mb-2"
              >Lieu</label
            >
            <input
              type="text"
              id="location"
              formControlName="location"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Lieu"
            />
            <div
              *ngIf="
                offerForm.get('location')?.invalid &&
                offerForm.get('location')?.touched
              "
              class="text-red-500 mt-1"
            >
              Le lieu est requis
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="mb-4">
              <label
                for="contractType"
                class="block text-gray-700 font-medium mb-2"
                >Type de contrat</label
              >
              <select
                id="contractType"
                formControlName="contractType"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="INTERNSHIP">Stage</option>
                <option value="APPRENTICESHIP">Apprentissage</option>
              </select>
            </div>
            <div class="mb-4">
              <label for="status" class="block text-gray-700 font-medium mb-2"
                >Statut</label
              >
              <select
                id="status"
                formControlName="status"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="OPEN">Ouverte</option>
                <option value="FILLED">Pourvue</option>
                <option value="CLOSED">Fermée</option>
                <option value="CANCELLED">Annulée</option>
              </select>
            </div>
          </div>
          <div class="mb-4">
            <label for="startDate" class="block text-gray-700 font-medium mb-2"
              >Date de début</label
            >
            <input
              type="date"
              id="startDate"
              formControlName="startDate"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div
              *ngIf="
                offerForm.get('startDate')?.invalid &&
                offerForm.get('startDate')?.touched
              "
              class="text-red-500 mt-1"
            >
              La date de début est requise
            </div>
          </div>
          <div class="mb-4">
            <label for="duration" class="block text-gray-700 font-medium mb-2"
              >Durée (semaines)</label
            >
            <input
              type="number"
              id="duration"
              formControlName="duration"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
            <div
              *ngIf="
                offerForm.get('duration')?.invalid &&
                offerForm.get('duration')?.touched
              "
              class="text-red-500 mt-1"
            >
              La durée est requise
            </div>
          </div>
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              (click)="closeOfferModal()"
              class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              type="submit"
              [disabled]="offerForm.invalid"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
            >
              {{ editingOffer ? 'Mettre à jour' : 'Ajouter' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [],
})
export class CompanyPageComponent implements OnInit {
  company!: Company;
  StatusCompany = StatusCompany;
  OfferContractType = OfferContractType;
  OfferStatus = OfferStatus;

  // Contact modal state
  showContactModal = false;
  editingContact: ContactEmployee | null = null;
  contactForm: FormGroup;

  // Offer modal state
  showOfferModal = false;
  editingOffer: Offre | null = null;
  offerForm: FormGroup;

  // Comment modal state
  showCommentModal = false;
  editingComment: any = null;
  commentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private companyService: CompanyService,
    private userService: UserService,
    private commentService: CompanyCommentService,
    private offreService: OffreService
  ) {
    // initialize forms
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      status: [StatusCompany.RH, Validators.required],
    });

    this.offerForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      location: ['', Validators.required],
      contractType: [OfferContractType.INTERNSHIP, Validators.required],
      status: [OfferStatus.OPEN, Validators.required],
      startDate: ['', Validators.required],
      duration: [1, [Validators.required, Validators.min(1)]],
    });

    this.commentForm = this.fb.group({
      content: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    // load company on route change
    this.route.params.subscribe((params) => {
      const companyId = params['id'];
      if (companyId) {
        this.companyService.getCompanyById(companyId).subscribe((company) => {
          this.company = company;
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/stages/company-list']);
  }

  // ——————————————
  // Company status toggles
  // ——————————————
  toggleValidated(): void {
    const newVal = !this.company.validated;
    this.companyService.setCompanyValidated(this.company.id_company, newVal)
      .subscribe(updated => {
        this.company.validated = updated;
      });
  }

  toggleBlacklisted(): void {
    const newVal = !this.company.blacklisted;
    this.companyService.setCompanyBlacklisted(this.company.id_company, newVal)
      .subscribe({
        next: (result) => {
          if (result) {
            this.company.blacklisted = newVal;
            console.log(`Company blacklist status changed to: ${newVal}`);
          }
        },
        error: (err) => {
          console.error('Error toggling blacklist status:', err);
        }
      });
  }

  // ——————————————
  // Contacts
  // ——————————————
  openContactModal(contact?: ContactEmployee): void {
    this.editingContact = contact ? { ...contact } : null;
    this.contactForm.reset({
      name: contact?.name ?? '',
      email: contact?.email ?? '',
      phone: contact?.phone ?? '',
      status: contact?.status ?? StatusCompany.RH,
    });
    this.showContactModal = true;
  }

  closeContactModal(): void {
    this.showContactModal = false;
    this.editingContact = null;
  }

  saveContact(): void {
    const payload = this.contactForm.value;
    if (this.editingContact) {
      const updated = { ...this.editingContact, ...payload };
      this.companyService
        .updateCompanyContacts(
          this.company.id_company,
          this.editingContact.contact_id,
          updated
        )
        .subscribe((contact: any) => {
          const i = this.company.contact_employes.findIndex(
            (c) => c.contact_id === contact.contact_id
          );
          if (i > -1) this.company.contact_employes[i] = contact;
          this.closeContactModal();
        });
    } else {
      this.companyService
        .createCompanyContact(this.company.id_company, payload)
        .subscribe((contact: any) => {
          this.company.contact_employes.push(contact);
          this.closeContactModal();
        });
    }
  }

  toggleArchive(contact: ContactEmployee): void {
    // this.companyService.archiveContactEmployee(this.company.id_company, contact.contact_id, !contact.archived)
    //   .subscribe(updated => contact.archived = updated.archived);
  }

  deleteContact(contact: ContactEmployee): void {
    this.companyService
      .deleteCompanyContacts(this.company.id_company, contact.contact_id)
      .subscribe(() => {
        this.company.contact_employes = this.company.contact_employes.filter(
          (c) => c.contact_id !== contact.contact_id
        );
      });
  }

  // ——————————————
  // Job Offers
  // ——————————————
  openOfferModal(offer?: any): void {
    this.editingOffer = offer ? { ...offer } : null;
    this.offerForm.reset({
      title: offer?.title ?? '',
      description: offer?.description ?? '',
      location: offer?.location ?? '',
      contractType: offer?.contractType ?? OfferContractType.INTERNSHIP,
      status: offer?.status ?? OfferStatus.OPEN,
      startDate: offer?.startDate
        ? this.formatDateForInput(offer.startDate)
        : '',
      duration: offer?.duration ?? 1,
    });
    this.showOfferModal = true;
  }

  closeOfferModal(): void {
    this.showOfferModal = false;
    this.editingOffer = null;
  }

  saveOffer(): void {
    const formValues = this.offerForm.value;

    const payload = {
      ...formValues,
      startDate: formValues.startDate
        ? new Date(formValues.startDate + 'T00:00:00Z').toISOString()
        : null,
      company_id: this.company.id_company,
    };

    if (this.editingOffer) {
      const updated = { ...this.editingOffer, ...payload };
      this.offreService
        .updateOffer(this.editingOffer.id, updated)
        .subscribe((offer) => {
          const i = this.company.job_offers.findIndex((o) => o.id === offer.id);
          if (i > -1) {
            // Convert the returned offer to the correct type
            const typedOffer = {
              ...offer,
              title: String(offer.title),
              description: String(offer.description),
              location: String(offer.location),
            } as unknown as any;
            this.company.job_offers[i] = typedOffer;
          }
          this.closeOfferModal();
        });
    } else {
      this.offreService.createOffer(payload).subscribe((offer) => {
        // Convert the returned offer to the correct type
        const typedOffer = {
          ...offer,
          title: String(offer.title),
          description: String(offer.description),
          location: String(offer.location),
        } as unknown as any;
        this.company.job_offers.push(typedOffer);
        this.closeOfferModal();
      });
    }
  }

  deleteOffer(offer: any): void {
    this.offreService.deleteOffer(offer.id)
      .subscribe(() => {
        this.company.job_offers =
          this.company.job_offers.filter(o => o.id !== offer.id);
      });
  }

  // ——————————————
  // Comments
  // ——————————————
  openCommentModal(comment?: any): void {
    this.editingComment = comment ? { ...comment } : null;
    this.commentForm.reset({ content: comment?.content ?? '' });
    this.showCommentModal = true;
  }

  closeCommentModal(): void {
    this.showCommentModal = false;
    this.editingComment = null;
  }

  saveComment(): void {
    const { content } = this.commentForm.value;
    if (this.editingComment) {
      this.commentService
        .updateComment(this.editingComment.id, content)
        .subscribe((updated) => {
          const i = this.company.company_comment.findIndex(
            (c) => c.id === updated.id
          );
          if (i > -1) this.company.company_comment[i] = updated;
          this.closeCommentModal();
        });
    } else {
      this.commentService
        .addComment(this.company.id_company, content)
        .subscribe({
          next: (comment) => {
            this.company.company_comment.push(comment);
            this.closeCommentModal();
          },
        });
    }
  }

  deleteComment(comment: any): void {
    this.commentService.deleteComment(comment.id).subscribe(() => {
      this.company.company_comment = this.company.company_comment.filter(
        (c) => c.id !== comment.id
      );
    });
  }

  // ——————————————
  // Helpers
  // ——————————————
  private formatDateForInput(date: string): string {
    return new Date(date).toISOString().substring(0, 10);
  }

  getStatusText(): string {
    if (this.company.blacklisted) return 'Liste noire';
    else if (this.company.validated) return 'Validé';
    else return 'En attente de validation';
  }

  getStatusClass(contact: ContactEmployee): string {
    if (contact.archived) return 'text-gray-500';
    else if (contact.status === StatusCompany.EMPLOYEE) return 'text-green-600';
    else return 'text-yellow-600';
  }

  getContractTypeText(type: string | OfferContractType): string {
    switch (type) {
      case OfferContractType.INTERNSHIP:
        return 'Stage';
      case OfferContractType.APPRENTICESHIP:
        return 'Apprentissage';
      default:
        return 'Inconnu';
    }
  }

  getOfferStatusText(status: string | OfferStatus): string {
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
