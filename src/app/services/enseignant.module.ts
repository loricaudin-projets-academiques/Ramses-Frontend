import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnseignantListComponent } from '../enseignants/composants/enseignant-list/enseignant-list.component';
import { EnseignantService } from './enseignant.service';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    EnseignantListComponent,
  ],
  imports: [
    CommonModule,HttpClientModule
  ],
  exports: [
    EnseignantListComponent, // Exportez le composant pour qu'il soit disponible à l'extérieur
  ],
  providers: [EnseignantService], 
})
export class EnseignantModule {}
