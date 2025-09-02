import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListPageComponent } from './list-page/list-page.component';
import { AddEditPageComponent } from './add-edit-page/add-edit-page.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { VcConfirmDialogModule, VcLoaderModule } from 'src/shared/components';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: ListPageComponent
	},
	{
		path: 'edit/:id',
		component: AddEditPageComponent,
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
		MatInputModule,
		MatFormFieldModule,
		MatIconModule,
    FormsModule,
    ReactiveFormsModule,
		CKEditorModule,
    VcConfirmDialogModule,
    VcLoaderModule
  ],
  declarations: [ListPageComponent, AddEditPageComponent],
  exports: [ListPageComponent, AddEditPageComponent],
})
export class PageModule {}
