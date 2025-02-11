import { Component, EventEmitter, Input, Output } from '@angular/core';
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

  @Input()
  displayDeleteButton: boolean = false;

  @Output()
  clickCancelEmitter = new EventEmitter<number>

  isHover: boolean = false;
  srcImageDelete: String = 'icon/delete.png';
  srcImageDate: String = 'icon/date.png';

  onMouseEnter(): void {
    this.isHover = true;
  }

  onMouseLeave(): void {
    this.isHover = false;
  }

  onClickCancelLog(): void {
    this.clickCancelEmitter.emit(this.rgpdLog.id);
  }

}
