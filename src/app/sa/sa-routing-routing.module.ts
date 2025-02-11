import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StagesDashboardComponent } from '@sa/stages-dashboard/stages-dashboard.component';
import { OfferListComponent } from '@sa/offer-list/offer-list.component';
import { MyOfferComponent } from '@sa/my-offer/my-offer.component';
import { OfferProfilComponent } from '@sa/offer-profil/offer-profil.component';
const routes: Routes = [
  {
    path: '',
    component: StagesDashboardComponent,
    children: [
      {
        path: 'liste-offres',
        component: OfferListComponent
      },
      {
        path: 'mes-candidatures',
        component: MyOfferComponent
      },
      {
        path: 'mon-profil',
        component: OfferProfilComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaRoutingRoutingModule { }
