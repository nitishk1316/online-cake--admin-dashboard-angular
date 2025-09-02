import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { NotificationComponent } from './notification.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { VcConfirmDialogModule } from 'src/shared/components';
import { DateAgoPipe } from 'src/shared/services';
import { SharedServiceModule } from 'src/shared/services/services.module';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: NotificationComponent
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
		MatPaginatorModule,
		MatSortModule,
		MatIconModule,
		MatDialogModule,
		VcConfirmDialogModule,
		SharedServiceModule,
  ],
	providers:[],
  declarations: [NotificationComponent],
  exports: [NotificationComponent],
})
export class NotificationModule {}
