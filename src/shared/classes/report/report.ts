/**
 * Report Total
 */
export interface ReportTotal {
	product: number;
	type: number;
	order: number;
	amount: number;
	currency: string;
}

/**
 * Last 7 Days sale
 */
export interface ReportLast7DaysSale {
	date: string;
	total: number;
}