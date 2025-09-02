import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListCustomerComponent } from './list-customer/list-customer.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';
import { ListCustomerOrderComponent } from './list-customer-order/list-customer-order.component';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: ListCustomerComponent
	},
	{
		path: ':id/orders',
		component: ListCustomerOrderComponent,
	}
];


@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
		MatTableModule,
		MatCardModule,
		MatSlideToggleModule,
		MatButtonModule,
		TranslateModule,
		MatPaginatorModule,
		MatSortModule,
		MatInputModule,
		MatFormFieldModule,
		MatIconModule,
		FormsModule,
		MatDialogModule,
		MatDividerModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [ListCustomerComponent, ListCustomerOrderComponent],
  exports: [ListCustomerComponent, ListCustomerOrderComponent],
})
export class CustomerModule {}
