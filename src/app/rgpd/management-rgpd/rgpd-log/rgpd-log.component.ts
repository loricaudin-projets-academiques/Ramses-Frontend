import { Component, Input } from '@angular/core';
import { RgpdLogModel } from '../../models/rgpd-log.model';
import { CustomDatePipe } from '../../pipe/custom-date.pipe';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-rgpd-log',
  standalone: true,
  imports: [CustomDatePipe, NgClass],
  templateUrl: './rgpd-log.component.html',
  styleUrl: './rgpd-log.component.css'
})
export class RgpdLogComponent {

  @Input()
  rgpdLog !: RgpdLogModel;

  srcImageDate: String = 'icon/date.png'

}
