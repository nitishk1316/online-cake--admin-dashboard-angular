import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api.service';
import { Order, ReportLast7DaysSale, ReportTotal } from 'src/shared/classes';

@Injectable({
  	providedIn: 'root',
})
export class ReportService {
  /**
   * report Service
 	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
  	) {
	}

	public getReport(): Observable<ReportTotal> {
		return this.apiService.get('/admin/reports');
	}

	public getLast7DaysSales(): Observable<ReportLast7DaysSale[]> {
		return this.apiService.get('/admin/reports/last-7-days-sales');
	}

	public getLast7Orders(): Observable<Order[]> {
		return this.apiService.get('/admin/reports/last-7-orders');
	}
}
