import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CurrencyComponent } from './currency.component';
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
		component: CurrencyComponent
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
		MatSelectModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [CurrencyComponent],
  exports: [CurrencyComponent],
})
export class CurrencyModule {}
