import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListCouponComponent } from './list-coupon/list-coupon.component';
import { AddEditCouponComponent } from './add-edit-coupon/add-edit-coupon.component';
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
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: ListCouponComponent
	},
	{
		path: 'add',
		component: AddEditCouponComponent,
	},
	{
		path: 'edit/:id',
		component: AddEditCouponComponent,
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
		MatSortModule,
		MatInputModule,
		MatFormFieldModule,
		MatIconModule,
    FormsModule,
    ReactiveFormsModule,
		MatDialogModule,
		MatDividerModule,
		MatSelectModule,
		MatDatepickerModule,
		MatNativeDateModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [ListCouponComponent, AddEditCouponComponent],
  exports: [ListCouponComponent, AddEditCouponComponent],
})
export class CouponModule {}
