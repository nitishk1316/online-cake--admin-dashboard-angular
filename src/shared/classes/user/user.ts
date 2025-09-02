/**
 * Delivery
 */
export interface Delivery {
	_id: number;
	firstName: string;
	lastName: string;
	email: string;
	mobileNumber: string;
	active;
	orderDelivered: number;
	createdAt: string;
}

/**
 * User
 */
 export interface User {
	_id: number;
	firstName: string;
	lastName: string;
	email: string;
	mobileNumber: string;
	active: boolean;
	orderPurchased: number;
	createdAt: string;
}

/**
 * Delivery Payload
 */
 export interface DeliveryPayload {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	mobileNumber: string;
}


/**
 * Delivery Update Payload
 */
 export interface DeliveryUpdatePayload {
	firstName: string;
	lastName: string;
}
/**
 * User List
 */
export interface UserList {
	data: User[];
	total: number;
}

/**
 * User Search
 */
export interface UserSearch {
	page?: number;
	limit?: number;
	email?: string;
	sortBy?: string;
	orderBy?: number;
}