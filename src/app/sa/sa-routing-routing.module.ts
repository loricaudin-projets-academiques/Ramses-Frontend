import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StagesDashboardComponent } from '@sa/stages-dashboard/stages-dashboard.component';
import { OfferListComponent } from '@sa/offer-list/offer-list.component';
import { MyOfferComponent } from '@sa/my-offer/my-offer.component';
import { OfferProfilComponent } from '@sa/offer-profil/offer-profil.component';
import { GererOffresComponent } from '@sa/gerer-offres/gerer-offres.component';
import { CreerOffreComponent } from '@sa/creer-offre/creer-offre.component';
import { GererOffresExistantesComponent } from '@sa/gerer-offres-existantes/gerer-offres-existantes.component';
import { EditOfferComponent } from '@sa/edit-offer/edit-offer.component';
import { CompanyListComponent } from '@sa/company-list/company-list.component';
import { CompanyPageComponent } from '@sa/company-page/company-page.component';
import { ContractComponent } from './contract/contract.component';

const routes: Routes = [
  {
    path: '',
    component: StagesDashboardComponent,
    children: [
      { path: 'liste-offres', component: OfferListComponent },
      {path: 'company-list', component: CompanyListComponent},
      {path: 'contract', component: ContractComponent},
      {path: 'company-info/:id', component: CompanyPageComponent},
      { path: 'mes-candidatures', component: MyOfferComponent },
      { path: 'mon-profil', component: OfferProfilComponent },
      {
        path: 'gerer-offres',
        component: GererOffresComponent,
        children: [
          { path: 'creer-offre', component: CreerOffreComponent },
          { path: 'gerer-offres-existantes', component: GererOffresExistantesComponent },
          { path: 'edit/:id', component: EditOfferComponent },
          { path: '', redirectTo: 'creer-offre', pathMatch: 'full' }
        ]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaRoutingRoutingModule { }
