import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { StoreInfoComponent } from './store-info.component';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: StoreInfoComponent
	}
];

@NgModule({
  imports: [
		CommonModule,
		RouterModule.forChild(routes),
		MatCardModule,
		MatButtonModule,
		TranslateModule,
		MatInputModule,
		MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [StoreInfoComponent],
  exports: [StoreInfoComponent],
})
export class StoreInfoModule {}
