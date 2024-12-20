import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OffreService } from '../services/offre.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-offre-detail',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './offre-detail.component.html',
  styleUrl: './offre-detail.component.css'
})
export class OffreDetailComponent {
  id: number;
  offre: any;
  constructor(private offreService: OffreService, private route: ActivatedRoute, private router: Router) { 
    this.id = this.route.snapshot.params['id'];
    this.offre = this.offreService.getOffre(this.id);
  }
  
  goBack() {
    this.router.navigate(['/offres']);
  }
}
