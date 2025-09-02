import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DeliveryTaxComponent } from './delivery-tax/delivery-tax.component';
import { DeliveryCoverageComponent } from './delivery-coverage/delivery-coverage.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: DeliveryTaxComponent
	},
	{
		path: 'coverage',
		pathMatch: 'full',
		component: DeliveryCoverageComponent
	}
];

@NgModule({
  imports: [
		CommonModule,
		RouterModule.forChild(routes),
		MatTableModule,
		MatCardModule,
		MatButtonModule,
		TranslateModule,
		MatInputModule,
		MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
		MatSelectModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [DeliveryTaxComponent, DeliveryCoverageComponent],
  exports: [DeliveryTaxComponent, DeliveryCoverageComponent],
})
export class TaxCoverageModule {}
