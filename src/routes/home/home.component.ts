import { Component } from '@angular/core';
import { Order, ReportLast7DaysSale, ReportTotal } from 'src/shared/classes';
import { ReportService } from 'src/shared/services';

@Component({
  selector: 'vc-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
	public reportTotal: ReportTotal = {
		product: 0,
		type: 0,
		order: 0,
		amount: 0,
		currency: 'USD'
	};
	public last7DaysColumns: string[] = ['date', 'total'];
	public last7DaysColumnsData: ReportLast7DaysSale[] = [];
	public last7OrdersColumns: string[] = ['_id', 'grandTotal', 'method', 'count', 'createdAt'];
	public last7OrdersColumnsData: Order[] = [];

	constructor(
		private reportService: ReportService
	) {}

	ngOnInit(): void {
		this.getReport();
		this.getLast7DaysSales();
		this.getLast7Orders();
	}

	/**
	 * Get report total
	 */
	getReport() {
		this.reportService.getReport().subscribe((response: ReportTotal) => {
			this.reportTotal = response;
		});
	}

	/**
	 * Get Last 7 days sales
	 */
	getLast7DaysSales() {
		this.reportService.getLast7DaysSales().subscribe((response: ReportLast7DaysSale[]) => {
			this.last7DaysColumnsData = response;
		});
	}

	/**
	 * Get Last 7 orders
	 */
	 getLast7Orders() {
		this.reportService.getLast7Orders().subscribe((response: Order[]) => {
			this.last7OrdersColumnsData = response;
		});
	}
}
