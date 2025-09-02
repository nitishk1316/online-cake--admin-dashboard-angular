/**
 * Deal Type
 */
export enum DealType {
	UPTO_OFF = 'UPTO_OFF',
	MIN_OFF = 'MIN_OFF',
	UNDER = 'UNDER'
}

/**
 * Deal Payload
 */
export interface DealPayload {
	title: string;
	image: string;
	dealType: string;
	value: number;
	type: number;
}

/**
 * Deal
 */
export interface Deal  {
	_id: number;
	title: string;
	image: string;
	dealType: string;
	value: number;
	type: number;
	active: boolean;
}

/**
 * Deal List
 */
export interface DealList {
	data: Deal[];
	total: number;
}