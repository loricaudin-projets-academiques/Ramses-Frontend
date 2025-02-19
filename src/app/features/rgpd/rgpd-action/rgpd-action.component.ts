import { Component, Input } from '@angular/core';
import { RgpdActionModel } from '../models/rgpd-action.model';
import { NgClass } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-rgpd-action',
  standalone: true,
  imports: [NgClass],
  templateUrl: './rgpd-action.component.html',
  styleUrl: './rgpd-action.component.css'
})
export class RgpdActionComponent {

  @Input()
  actionRgpd !: RgpdActionModel;

  constructor(private router: Router,
    private route: ActivatedRoute) { }

  onActionClick(): void {
    this.router.navigate([this.actionRgpd.route], { relativeTo: this.route })
  }

}
