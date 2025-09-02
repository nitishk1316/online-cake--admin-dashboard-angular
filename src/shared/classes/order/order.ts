import { Address } from "../address/address";
import { User } from "../user/user";

/**
 * Order Status
 */
export enum OrderStatus {
	PENDING = 'PENDING',
	CONFIRMED = 'CONFIRMED',
	ON_THE_WAY = 'ON_THE_WAY',
	DELIVERED = 'DELIVERED',
	CANCELLED = 'CANCELLED'
}

/**
 * Payment Status
 */
export enum PaymentStatus {
	PENDING = 'PENDING',
	SUCCESS = 'SUCCESS',
	FAILED = 'FAILED',
}

export interface CardPayment {
	amount: number;
	capture_method: string;
	client_secret: string;
	currency: string;
	status: string;
	id: string;
}

/**
 * Order Product
 */
export interface OrderProduct {
	orderId?: number;
	productId: number;
	title: string;
	thumbnail: string;
	capacity: string;
	sellingPrice: number;
	originalPrice: number;
	discount?: number;
	quantity: number;
	total: number;
	type: number;
	isCancelled?: boolean;
}

/**
 * Order Delivery
 */
 export interface OrderAssign {
	name: string;
	id: number;
}

/**
 * Order
 */
export interface Order {
	_id: number;
	createdAt: string;
	currency: string;
	grandTotal: number;
	count: number;
	method: string;
	deliveryDate: string;
	deliveryTime: string;
	status: string;
	paymentStatus: string;
}

/**
 * Order List
 */
 export interface OrderList {
	data: Order[];
	total: number;
}

/**
 * Order Detail
 */
export interface OrderDetail extends Order {
	products: OrderProduct[];
	deliveryAddress: Address;
	paymentId: string;
	isWeb?: boolean;
	user: User;
}

/**
 * Order Delivery
 */
 export interface OrderAssignPayload {
	name: string;
	_id: number;
}

export interface OrderStatusPayload {
	status: string;
}

/**
 * Order Report
 */
 export interface OrderReport {
	amount: number;
	order: number;
}