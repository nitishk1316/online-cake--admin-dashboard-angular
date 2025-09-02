/**
 * Coupon Type
 */
 export enum CouponType {
	AMOUNT = 'AMOUNT',
	PERCENTAGE = 'PERCENTAGE'
}

/**
 * Coupon Payload
 */
export interface CouponPayload {
	code: string;
	couponType: string;
	discount: number;
	minAmount: number;
	maxDiscount: number;
	startDate: Date;
	endDate: Date;
	type: number;
}

/**
 * Coupon
 */
export interface Coupon {
	_id: number;
	code: string;
	couponType: string;
	discount: number;
	minAmount: number;
	maxDiscount: number;
	startDate: Date;
	endDate: Date;
	type: number;
	active: boolean;
}

/**
 * Coupon List
 */
export interface CouponList {
	data: Coupon[];
	total: number;
}