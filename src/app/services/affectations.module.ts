import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnseignantListComponent } from '../enseignants/composants/enseignant-list/enseignant-list.component';
import { AffectationsComponent } from '../affectations/affectations.component';
import { EnseignantService } from './enseignant.service';
import { AffectationsService } from './affectations.service';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';


@NgModule({
  declarations: [
    AffectationsComponent,
  ],
  imports: [
    CommonModule,HttpClientModule
  ],
  exports: [
    AffectationsComponent,
  ],
  providers: [AffectationsService], 
})
export class AffectationModule {}
