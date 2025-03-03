import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { OffreService } from '@sa/services/offre.service';

@Component({
  selector: 'app-card-offer',
  standalone: true,
  templateUrl: './card-offer.component.html',
  styleUrls: ['./card-offer.component.css']
})
export class CardOfferComponent {
  @Input() offer: any;
  @Output() click = new EventEmitter<any>();

  constructor(private router: Router, private http: HttpClient, private offreService: OffreService) {}

  showOfferDetails() {
    this.click.emit(this.offer);
  }
}