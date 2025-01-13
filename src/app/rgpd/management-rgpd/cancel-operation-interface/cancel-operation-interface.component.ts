import { Component } from '@angular/core';
import { RgpdLogModel } from '../../models/rgpd-log.model';
import { RgpdLogComponent } from '../rgpd-log/rgpd-log.component';
import { RgpdLogService } from '../../services/rgpd-log/rgpd-log.service';

@Component({
  selector: 'app-cancel-operation-interface',
  standalone: true,
  imports: [RgpdLogComponent],
  templateUrl: './cancel-operation-interface.component.html',
  styleUrl: './cancel-operation-interface.component.css'
})
export class CancelOperationInterfaceComponent {
  rgpdLogList: RgpdLogModel[] = [];

  constructor(private rgpdLogService: RgpdLogService) {}

  ngOnInit(): void {
    this.rgpdLogService.fetchAllRgpdLogByUser().subscribe(data => {
      this.rgpdLogList = data;
    });
  }
}
