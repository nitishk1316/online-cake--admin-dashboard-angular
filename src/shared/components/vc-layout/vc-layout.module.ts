import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { TranslateModule } from '@ngx-translate/core';
import { VcHeaderComponent } from './vc-header/vc-header.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { VcLayoutComponent } from './vc-layout.component';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { LayoutModule } from '@angular/cdk/layout';
import { MatBadgeModule } from '@angular/material/badge';

@NgModule({
  imports: [
		CommonModule,
		RouterModule,
		TranslateModule,
		MatSidenavModule,
		MatDialogModule,
		MatButtonModule,
		MatInputModule,
		MatToolbarModule,
		MatSelectModule,
		MatListModule,
		MatIconModule,
		MatMenuModule,
		LayoutModule,
		MatBadgeModule
	],
	declarations: [VcHeaderComponent, VcLayoutComponent],
	exports: [VcHeaderComponent, VcLayoutComponent]
})
export class VcLayoutModule {}
