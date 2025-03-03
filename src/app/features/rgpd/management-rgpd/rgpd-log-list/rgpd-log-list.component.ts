import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { AbstractManagementRgpd } from '../abstract-management-rgpd';
import { RgpdLogModel } from '../../models/rgpd-log.model';
import { RgpdLogComponent } from '../rgpd-log/rgpd-log.component';
import { RgpdLogService } from '../../services/rgpd-log/rgpd-log.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';

@Component({
  selector: 'app-retraction-log',
  standalone: true,
  imports: [NgClass, RgpdButtonComponent, RgpdLogComponent],
  templateUrl: './rgpd-log-list.component.html',
  styleUrls: ['./rgpd-log-list.component.css', '../../styles/manage-rgpd.css']
})
export class RgpdLogListComponent extends AbstractManagementRgpd {

  rgpdLogList: RgpdLogModel[] = [];

  constructor(
    override router: Router,
    override route: ActivatedRoute,
    private dialog: MatDialog,
    private rgpdLogService: RgpdLogService,
    private userIdRgpdService: UserIdRgpdService
  ) {
    super(router, route);
  }

  ngOnInit(): void {
    this.userIdRgpdService.getUserId().subscribe((data) => {
      this.rgpdLogService.fetchAllRgpdLogByUser(data).subscribe(data => {
        this.rgpdLogList = data;
        this.isLoading = false;
        console.log(data)
      });
    });
  }
}
