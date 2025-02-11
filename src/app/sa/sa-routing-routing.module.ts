import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StagesDashboardComponent } from '@sa/stages-dashboard/stages-dashboard.component';
import { OfferListComponent } from '@sa/offer-list/offer-list.component';

const routes: Routes = [
  {
    path: '',
    component: StagesDashboardComponent,
    children: [
      {
        path: 'liste-offres',
        component: OfferListComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaRoutingRoutingModule { }
