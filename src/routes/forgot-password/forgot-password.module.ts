import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ForgotPasswordComponent } from './forgot-password.component';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: ForgotPasswordComponent
	}
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
		TranslateModule,
		MatCardModule,
		MatInputModule,
		MatButtonModule,
		MatFormFieldModule,
	],
  declarations: [ForgotPasswordComponent],
  exports: [ForgotPasswordComponent],
})
export class ForgotPasswordModule {}
