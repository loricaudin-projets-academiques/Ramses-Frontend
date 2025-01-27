import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { HoraireService } from './horaire.service';
import { HoraireComponent } from '../horaire/horaire.component';

@NgModule({
  declarations: [HoraireComponent],
  imports: [CommonModule, HttpClientModule],
  providers: [HoraireService],
  exports: [HoraireComponent],
})
export class HoraireModule {}
