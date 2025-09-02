/**
 * Payment Type
 */
export const PaymentType = {
	COD: 'COD',
	CARD: 'CARD'
}

/**
 * Pay Method
 */
export interface PayMethod {
	_id: string;
	method: string;
	active: boolean;
}