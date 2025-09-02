import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { OutOfStockComponent } from './out-of-stock.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: OutOfStockComponent
	}
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
		MatTableModule,
		MatCardModule,
		TranslateModule,
		MatPaginatorModule,
		MatIconModule,
		MatButtonModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [OutOfStockComponent],
  exports: [OutOfStockComponent],
})
export class OutOfStockModule {}
