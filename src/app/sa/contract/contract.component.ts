import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

// Définition des types d'enums
enum ContractType {
  STAGE = 'STAGE',
  ALTERNANCE = 'ALTERNANCE'
}

enum StageStep {
  TROUVER_ENTREPRISE = 'Trouver entreprise',
  FORMULAIRE_SUJET = 'Formulaire sujet/techno',
  VALIDATION_SUJET = 'Validation sujet',
  AFFECTATION_TUTEUR = 'Affectation tuteur',
  SUIVI_AVANCEMENT = 'Suivi avancement Monstage',
  VALIDATION_CONVENTION = 'Validation convention',
  FORMULAIRE_VISITE = 'Formulaire rapport visite',
  RUPTURE = 'Rupture'
}

enum AlternanceStep {
  TROUVER_ENTREPRISE = 'Trouver entreprise',
  FORMULAIRE_SUJET = 'Formulaire sujet/techno',
  VALIDATION_SUJET = 'Validation sujet',
  CHOIX_GROUPE = 'Choix du groupe',
  MAIL_OFALINK = 'Mail ofalink en fonction du groupe',
  VALIDATION_OFALINK = 'Statut validation ofalink',
  AFFECTATION_TUTEURS = 'Affectation tuteurs',
  RUPTURE = 'Rupture'
}

enum StepStatus {
  NOT_STARTED = 'Non commencé',
  IN_PROGRESS = 'En cours',
  COMPLETED = 'Terminé',
  BLOCKED = 'Bloqué'
}

// Interface pour l'étape de procédure
interface Step {
  id: number;
  name: string;
  status: StepStatus;
  startDate?: Date;
  completionDate?: Date;
  notes: string;
  isEditing: boolean;
}

// Interface pour les offres
interface Offer {
  id: number;
  title: string;
  company: string;
  studentName: string;
  contractType: ContractType;
  steps: Step[];
  startDate?: Date;
  endDate?: Date;
  isSelected: boolean;
}

@Component({
  selector: 'app-contract',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6">Suivi des procédures de contrats</h1>
      
      <!-- Filtres -->
      <div class="mb-6 bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-3">Filtres</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Type de contrat</label>
            <select 
              [(ngModel)]="filterContractType" 
              (change)="applyFilters()"
              class="w-full p-2 border rounded shadow-sm">
              <option value="">Tous</option>
              <option [value]="ContractType.STAGE">Stage</option>
              <option [value]="ContractType.ALTERNANCE">Alternance</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Entreprise</label>
            <input 
              type="text" 
              [(ngModel)]="filterCompany" 
              (input)="applyFilters()"
              class="w-full p-2 border rounded shadow-sm" 
              placeholder="Filtrer par entreprise">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Étudiant</label>
            <input 
              type="text" 
              [(ngModel)]="filterStudent" 
              (input)="applyFilters()"
              class="w-full p-2 border rounded shadow-sm" 
              placeholder="Filtrer par étudiant">
          </div>
        </div>
      </div>

      <!-- Liste des offres -->
      <div class="mb-8">
        <h2 class="text-xl font-semibold mb-3">Offres ({{ filteredOffers.length }})</h2>
        <div class="bg-white rounded shadow overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Étudiant</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Entreprise</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progression</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr *ngFor="let offer of filteredOffers" [class.bg-blue-50]="offer.isSelected">
                <td class="px-6 py-4 whitespace-nowrap">{{ offer.studentName }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ offer.title }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ offer.company }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span 
                    [class]="offer.contractType === ContractType.STAGE ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'" 
                    class="px-2 py-1 text-xs rounded-full">
                    {{ offer.contractType }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      class="bg-blue-600 h-2.5 rounded-full" 
                      [style.width]="calculateProgress(offer) + '%'"></div>
                  </div>
                  <div class="text-xs text-gray-500 mt-1">{{ calculateProgress(offer) }}%</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <button 
                    (click)="selectOffer(offer)"
                    class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Détails
                  </button>
                </td>
              </tr>
              <tr *ngIf="filteredOffers.length === 0">
                <td colspan="6" class="px-6 py-4 text-center text-gray-500">
                  Aucune offre trouvée
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Détails de procédure -->
      <div *ngIf="selectedOffer" class="bg-white rounded shadow p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-semibold">
            Procédure {{ selectedOffer.contractType }} - {{ selectedOffer.studentName }}
          </h2>
          <div>
            <button 
              (click)="addStep()"
              class="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 mr-2">
              Ajouter une étape
            </button>
            <button 
              (click)="deselectOffer()"
              class="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
              Fermer
            </button>
          </div>
        </div>

        <!-- Informations sur l'offre -->
        <div class="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded">
          <div>
            <p class="text-sm text-gray-500">Entreprise</p>
            <p class="font-semibold">{{ selectedOffer.company }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-500">Titre de l'offre</p>
            <p class="font-semibold">{{ selectedOffer.title }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-500">Période</p>
            <p class="font-semibold" *ngIf="selectedOffer.startDate && selectedOffer.endDate">
              {{ selectedOffer.startDate | date:'dd/MM/yyyy' }} - {{ selectedOffer.endDate | date:'dd/MM/yyyy' }}
            </p>
            <p class="text-gray-400 italic" *ngIf="!selectedOffer.startDate || !selectedOffer.endDate">
              Non définie
            </p>
          </div>
        </div>

        <!-- Liste des étapes -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Étapes de la procédure</h3>
          
          <!-- Édition d'étape -->
          <div *ngIf="showStepForm" class="mb-6 p-4 border border-blue-200 bg-blue-50 rounded">
            <h4 class="font-semibold mb-3">Modifier l'étape</h4>
            <form [formGroup]="stepForm" (ngSubmit)="saveStep()">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Nom de l'étape</label>
                  <select formControlName="name" class="w-full p-2 border rounded shadow-sm">
                    <option value="">Sélectionner une étape</option>
                    <optgroup *ngIf="selectedOffer.contractType === ContractType.STAGE" label="Étapes Stage">
                      <option *ngFor="let step of getStageSteps()" [value]="step">{{ step }}</option>
                    </optgroup>
                    <optgroup *ngIf="selectedOffer.contractType === ContractType.ALTERNANCE" label="Étapes Alternance">
                      <option *ngFor="let step of getAlternanceSteps()" [value]="step">{{ step }}</option>
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                  <select formControlName="status" class="w-full p-2 border rounded shadow-sm">
                    <option *ngFor="let status of getStatusOptions()" [value]="status">{{ status }}</option>
                  </select>
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                  <input type="date" formControlName="startDate" class="w-full p-2 border rounded shadow-sm">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                  <input type="date" formControlName="completionDate" class="w-full p-2 border rounded shadow-sm">
                </div>
              </div>
              
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea formControlName="notes" rows="3" class="w-full p-2 border rounded shadow-sm"></textarea>
              </div>
              
              <div class="flex justify-end space-x-2">
                <button 
                  type="button"
                  (click)="cancelStepEdit()"
                  class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
                  Annuler
                </button>
                <button 
                  type="submit"
                  [disabled]="stepForm.invalid"
                  class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>

          <!-- Liste des étapes -->
          <div class="bg-white border rounded overflow-hidden">
            <div *ngIf="selectedOffer.steps.length === 0" class="p-4 text-center text-gray-500">
              Aucune étape définie pour cette procédure
            </div>
            <table *ngIf="selectedOffer.steps.length > 0" class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Étape</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date début</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date fin</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr *ngFor="let step of selectedOffer.steps">
                  <td class="px-6 py-4">{{ step.name }}</td>
                  <td class="px-6 py-4">
                    <span 
                      [class]="getStatusClass(step.status)" 
                      class="px-2 py-1 text-xs rounded-full">
                      {{ step.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4">{{ step.startDate | date:'dd/MM/yyyy' || '-' }}</td>
                  <td class="px-6 py-4">{{ step.completionDate | date:'dd/MM/yyyy' || '-' }}</td>
                  <td class="px-6 py-4">
                    <span class="line-clamp-1">{{ step.notes || '-' }}</span>
                  </td>
                  <td class="px-6 py-4">
                    <button 
                      (click)="editStep(step)"
                      class="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 mr-1">
                      Modifier
                    </button>
                    <button 
                      (click)="deleteStep(step)"
                      class="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">
                      Supprimer
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ContractComponent implements OnInit {
  // Exposer les enums au template
  ContractType = ContractType;
  StepStatus = StepStatus;

  // Propriétés pour la pagination et le filtrage
  filterContractType = '';
  filterCompany = '';
  filterStudent = '';
  
  // Liste des offres et filtres
  offers: Offer[] = [];
  filteredOffers: Offer[] = [];
  selectedOffer: Offer | null = null;
  
  // Formulaire d'édition d'étape
  stepForm!: FormGroup;
  showStepForm = false;
  
  constructor(private fb: FormBuilder) {}
  
  ngOnInit(): void {
    this.initStepForm();
    this.loadMockData();
    this.applyFilters();
  }
  
  initStepForm(): void {
    this.stepForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      status: [StepStatus.NOT_STARTED, Validators.required],
      startDate: [null],
      completionDate: [null],
      notes: [''],
      isEditing: [false]
    });
  }
  
  loadMockData(): void {
    // Création de données de test
    this.offers = [
      {
        id: 1,
        title: 'Développeur Full Stack',
        company: 'Tech Solutions',
        studentName: 'Sophie Martin',
        contractType: ContractType.STAGE,
        isSelected: false,
        startDate: new Date('2025-06-01'),
        endDate: new Date('2025-08-31'),
        steps: [
          {
            id: 1,
            name: StageStep.TROUVER_ENTREPRISE,
            status: StepStatus.COMPLETED,
            startDate: new Date('2025-01-15'),
            completionDate: new Date('2025-02-10'),
            notes: 'Entreprise trouvée via le forum entreprises',
            isEditing: false
          },
          {
            id: 2,
            name: StageStep.FORMULAIRE_SUJET,
            status: StepStatus.COMPLETED,
            startDate: new Date('2025-02-12'),
            completionDate: new Date('2025-02-18'),
            notes: 'Formulaire complété et envoyé au responsable',
            isEditing: false
          },
          {
            id: 3,
            name: StageStep.VALIDATION_SUJET,
            status: StepStatus.IN_PROGRESS,
            startDate: new Date('2025-02-20'),
            notes: 'En attente de validation par le responsable pédagogique',
            isEditing: false
          }
        ]
      },
      {
        id: 2,
        title: 'Ingénieur DevOps',
        company: 'Cloud Systems',
        studentName: 'Lucas Dubois',
        contractType: ContractType.ALTERNANCE,
        isSelected: false,
        startDate: new Date('2025-09-01'),
        endDate: new Date('2026-08-31'),
        steps: [
          {
            id: 1,
            name: AlternanceStep.TROUVER_ENTREPRISE,
            status: StepStatus.COMPLETED,
            startDate: new Date('2025-03-05'),
            completionDate: new Date('2025-04-10'),
            notes: 'Entreprise trouvée via réseau personnel',
            isEditing: false
          },
          {
            id: 2,
            name: AlternanceStep.FORMULAIRE_SUJET,
            status: StepStatus.COMPLETED,
            startDate: new Date('2025-04-12'),
            completionDate: new Date('2025-04-20'),
            notes: 'Formulaire complété avec l\'aide du tuteur entreprise',
            isEditing: false
          }
        ]
      },
      {
        id: 3,
        title: 'Développeur Mobile',
        company: 'App Factory',
        studentName: 'Emma Bernard',
        contractType: ContractType.STAGE,
        isSelected: false,
        startDate: new Date('2025-04-01'),
        endDate: new Date('2025-07-31'),
        steps: []
      },
      {
        id: 4,
        title: 'Data Scientist',
        company: 'DataTech',
        studentName: 'Thomas Leroy',
        contractType: ContractType.ALTERNANCE,
        isSelected: false,
        startDate: new Date('2025-10-01'),
        endDate: new Date('2026-09-30'),
        steps: [
          {
            id: 1,
            name: AlternanceStep.TROUVER_ENTREPRISE,
            status: StepStatus.COMPLETED,
            startDate: new Date('2025-02-15'),
            completionDate: new Date('2025-03-20'),
            notes: 'Entreprise trouvée lors du salon de l\'emploi',
            isEditing: false
          },
          {
            id: 2,
            name: AlternanceStep.CHOIX_GROUPE,
            status: StepStatus.BLOCKED,
            startDate: new Date('2025-03-25'),
            notes: 'Problème avec la compatibilité des horaires',
            isEditing: false
          }
        ]
      }
    ];
  }
  
  applyFilters(): void {
    this.filteredOffers = this.offers.filter(offer => {
      const matchType = !this.filterContractType || offer.contractType === this.filterContractType;
      const matchCompany = !this.filterCompany || 
                          offer.company.toLowerCase().includes(this.filterCompany.toLowerCase());
      const matchStudent = !this.filterStudent || 
                          offer.studentName.toLowerCase().includes(this.filterStudent.toLowerCase());
      
      return matchType && matchCompany && matchStudent;
    });
  }
  
  selectOffer(offer: Offer): void {
    // Réinitialiser la sélection précédente
    this.offers.forEach(o => o.isSelected = false);
    
    // Sélectionner la nouvelle offre
    offer.isSelected = true;
    this.selectedOffer = offer;
    this.showStepForm = false;
  }
  
  deselectOffer(): void {
    if (this.selectedOffer) {
      this.selectedOffer.isSelected = false;
    }
    this.selectedOffer = null;
    this.showStepForm = false;
  }
  
  calculateProgress(offer: Offer): number {
    if (!offer.steps.length) return 0;
    
    const completedSteps = offer.steps.filter(step => 
      step.status === StepStatus.COMPLETED
    ).length;
    
    return Math.round((completedSteps / offer.steps.length) * 100);
  }
  
  getStatusClass(status: StepStatus): string {
    switch (status) {
      case StepStatus.COMPLETED:
        return 'bg-green-100 text-green-800';
      case StepStatus.IN_PROGRESS:
        return 'bg-blue-100 text-blue-800';
      case StepStatus.BLOCKED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
  
  // Fonctions pour les étapes de procédure
  addStep(): void {
    this.stepForm.reset({
      id: null,
      name: '',
      status: StepStatus.NOT_STARTED,
      startDate: null,
      completionDate: null,
      notes: '',
      isEditing: false
    });
    this.showStepForm = true;
  }
  
  editStep(step: Step): void {
    // Formater les dates pour l'input de type date
    const startDateStr = step.startDate ? this.formatDateForInput(step.startDate) : null;
    const completionDateStr = step.completionDate ? this.formatDateForInput(step.completionDate) : null;
    
    this.stepForm.setValue({
      id: step.id,
      name: step.name,
      status: step.status,
      startDate: startDateStr,
      completionDate: completionDateStr,
      notes: step.notes,
      isEditing: true
    });
    this.showStepForm = true;
  }
  
  saveStep(): void {
    if (this.stepForm.invalid || !this.selectedOffer) return;
    
    const formValues = this.stepForm.value;
    const step: Step = {
      id: formValues.id || this.getNextStepId(),
      name: formValues.name,
      status: formValues.status,
      startDate: formValues.startDate ? new Date(formValues.startDate) : undefined,
      completionDate: formValues.completionDate ? new Date(formValues.completionDate) : undefined,
      notes: formValues.notes || '',
      isEditing: false
    };
    
    // Mise à jour ou ajout d'une étape
    if (formValues.id) {
      const index = this.selectedOffer.steps.findIndex(s => s.id === formValues.id);
      if (index !== -1) {
        this.selectedOffer.steps[index] = step;
      }
    } else {
      this.selectedOffer.steps.push(step);
    }
    
    // Trier les étapes par ordre logique
    this.sortSteps();
    
    this.showStepForm = false;
  }
  
  cancelStepEdit(): void {
    this.showStepForm = false;
  }
  
  deleteStep(step: Step): void {
    if (!this.selectedOffer) return;
    
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'étape "${step.name}" ?`)) {
      this.selectedOffer.steps = this.selectedOffer.steps.filter(s => s.id !== step.id);
    }
  }
  
  // Fonctions utilitaires
  getNextStepId(): number {
    if (!this.selectedOffer) return 1;
    
    const maxId = this.selectedOffer.steps.reduce((max, step) => 
      step.id > max ? step.id : max, 0);
    return maxId + 1;
  }
  
  formatDateForInput(date: Date): string {
    return date.toISOString().split('T')[0];
  }
  
  sortSteps(): void {
    if (!this.selectedOffer) return;
    
    // Définir l'ordre des étapes selon le type de contrat
    const orderMap = new Map<string, number>();
    
    if (this.selectedOffer.contractType === ContractType.STAGE) {
      Object.values(StageStep).forEach((step, index) => {
        orderMap.set(step, index);
      });
    } else {
      Object.values(AlternanceStep).forEach((step, index) => {
        orderMap.set(step, index);
      });
    }
    
    // Trier les étapes selon l'ordre défini
    this.selectedOffer.steps.sort((a, b) => {
      const orderA = orderMap.get(a.name) ?? 999;
      const orderB = orderMap.get(b.name) ?? 999;
      return orderA - orderB;
    });
  }
  
  getStageSteps(): string[] {
    return Object.values(StageStep);
  }
  
  getAlternanceSteps(): string[] {
    return Object.values(AlternanceStep);
  }
  
  getStatusOptions(): string[] {
    return Object.values(StepStatus);
  }
}