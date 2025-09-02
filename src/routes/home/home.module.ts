import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { HomeComponent } from './home.component';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: HomeComponent
	}
];

@NgModule({
  imports: [
		CommonModule,
		RouterModule.forChild(routes),
		MatGridListModule,
		MatCardModule,
		MatMenuModule,
		MatIconModule,
		TranslateModule,
		MatTableModule,
		MatButtonModule
  ],
	declarations: [HomeComponent],
  exports: [HomeComponent],
})
export class HomedModule {}
