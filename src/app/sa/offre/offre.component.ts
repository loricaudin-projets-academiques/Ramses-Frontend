import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OffreService } from '../services/offre.service';
import { DatePipe } from '@angular/common';
import { OffreModel } from '@sa/models/offre/offre-model';

@Component({
  selector: 'app-offre',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './offre.component.html',
  styleUrl: './offre.component.css'
})
export class OffreComponent {
  offres: OffreModel[];
  constructor(private offreService: OffreService) {
    this.offres = this.offreService.getOffres();
  }
}
