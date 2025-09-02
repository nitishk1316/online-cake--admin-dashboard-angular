import { MapLocation } from "../common/common";

export enum TaxType {
	INCLUDED = 'INCLUDED',
	EXCLUDED = 'EXCLUDED'
}
/**
 * Store Payload
 */
export interface StorePayload {
	storeName: string;
	address: string;
	email: string;
	phoneNumber: string;
	location: MapLocation;
}

/**
 * Currency Payload
 */
export interface CurrencyPayload {
	symbol: string;
	code: string;
}

/**
 * Tax Payload
 */
export interface TaxPayload {
	title: string;
	percent: number;
}

/**
 * Delivery Tax Payload
 */
export interface DeliveryTaxPayload {
	deliveryCharges: number;
	minimumForFree: number;
	taxType: string;
	tax: TaxPayload;
}

/**
 * Store
 */
export interface Store {
	storeName: string;
	address: string;
	email: string;
	phoneNumber: string;
	location: MapLocation;
}

/**
 * Currency
 */
export interface Currency {
	symbol: string;
	code: string;
}

/**
 * Tax
 */
export interface Tax {
	title: string;
	percent: number;
}

/**
 * Delivery Tax
 */
export interface DeliveryTax {
	deliveryCharges: number;
	minimumForFree: number;
	taxType: string;
	tax: Tax;
}
