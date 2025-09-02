import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListDeliveryComponent } from './list-delivery/list-delivery.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field'
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { AddEditDeliveryComponent } from './add-edit-delivery/add-edit-delivery.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';
import { ListDeliveryOrderComponent } from './list-delivery-order/list-delivery-order.component';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: ListDeliveryComponent
	},
	{
		path: 'add',
		component: AddEditDeliveryComponent,
	},
	{
		path: ':id/orders',
		component: ListDeliveryOrderComponent,
	},
];

@NgModule({
  imports: [
		CommonModule,
		RouterModule.forChild(routes),
		MatTableModule,
		MatIconModule,
		MatSlideToggleModule,
		ReactiveFormsModule,
		MatCardModule,
		MatButtonModule,
		TranslateModule,
		MatPaginatorModule,
		MatSortModule,
		MatInputModule,
		MatFormFieldModule,
		FormsModule,
		MatDialogModule,
	  VcConfirmDialogModule,
    VcLoaderModule
	],
  declarations: [ListDeliveryComponent, AddEditDeliveryComponent, ListDeliveryOrderComponent],
	exports: [ListDeliveryComponent, AddEditDeliveryComponent, ListDeliveryOrderComponent],
})
export class DeliveryModule {}
