import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DeliverySlotComponent } from './delivery-slot.component';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: DeliverySlotComponent
	}
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
		MatCardModule,
		MatSlideToggleModule,
		MatButtonModule,
		TranslateModule,
		MatFormFieldModule,
		MatIconModule,
		FormsModule,
		MatDividerModule,
		MatSelectModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [DeliverySlotComponent],
  exports: [DeliverySlotComponent],
})
export class DeliverySlotModule {}
