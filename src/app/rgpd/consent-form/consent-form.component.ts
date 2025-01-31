import { Component } from '@angular/core';
import { RgpdService } from '../rgpd.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-consent-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './consent-form.component.html',
  styleUrl: './consent-form.component.css'
})

export class ConsentFormComponent {
  consent = { userId: 1, consented: false, purpose: '' };

  constructor(private rgpdService: RgpdService) {}

  submitConsent() {
    this.rgpdService.submitConsent(this.consent).subscribe(response => {
      console.log('Consent saved:', response);
    });
  }
}
