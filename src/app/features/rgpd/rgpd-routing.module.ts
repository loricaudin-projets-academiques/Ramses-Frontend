import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RgpdPageComponent } from './rgpd-page/rgpd-page.component';
import { ManageConsentComponent } from './management-rgpd/manage-consent/manage-consent.component';
import { RefractorInterfaceComponent } from './management-rgpd/refractor-interface/refractor-interface.component';
import { RgpdLogListComponent } from './management-rgpd/rgpd-log-list/rgpd-log-list.component';
import { DeleteDataInterfaceComponent } from './management-rgpd/delete-data-interface/delete-data-interface.component';
import { ModifyDataInterfaceComponent } from './management-rgpd/modify-data-interface/modify-data-interface.component';
import { CancelOperationInterfaceComponent } from './management-rgpd/cancel-operation-interface/cancel-operation-interface.component';
import { ModifyPasswordInterfaceComponent } from './management-rgpd/modify-password-interface/modify-password-interface.component';

const routes: Routes = [
  {
    path: '',
    component: RgpdPageComponent,
    children: [
      {
        path: 'manage-consent',
        component: ManageConsentComponent
      },
      {
        path: 'refractor-interface',
        component: RefractorInterfaceComponent,
        children: [
          {
            path: 'delete-data',
            component: DeleteDataInterfaceComponent
          },
          {
            path: 'modify-data',
            component: ModifyDataInterfaceComponent
          },
          {
            path: 'modify-password',
            component: ModifyPasswordInterfaceComponent
          },
          {
            path: 'cancel-operation',
            component: CancelOperationInterfaceComponent
          }
        ]
      },
      {
        path: 'retraction-log',
        component: RgpdLogListComponent
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RgpdRoutingModule { }
