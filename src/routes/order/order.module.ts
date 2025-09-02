import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListOrderComponent } from './list-order/list-order.component';
import { ViewOrderComponent } from './view-order/view-order.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: ListOrderComponent
	},
	{
		path: 'view/:id',
		component: ViewOrderComponent,
	},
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
		MatInputModule,
		MatFormFieldModule,
		MatIconModule,
		FormsModule,
		MatDialogModule,
		MatSelectModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [ListOrderComponent, ViewOrderComponent],
  exports: [ListOrderComponent, ViewOrderComponent],
})
export class OrderModule {}
