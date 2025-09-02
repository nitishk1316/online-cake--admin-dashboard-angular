import { NgModule } from '@angular/core';
import { AuthService } from './auth/auth.service';
import { ApiService } from './api/api.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthGuard } from './guard/auth.guard';
import { DateAgoPipe } from './pipes/date-ago.pipe';

@NgModule({
	imports: [
		MatSnackBarModule
	],
	providers: [
		AuthGuard,
		AuthService,
		ApiService,
	],
	declarations:[DateAgoPipe],
	exports: [DateAgoPipe]
})
export class SharedServiceModule {}
