/**
 * Type Payload
 */
export interface TypePayload {
	title: string;
	image: string;
	popular: boolean;
}

/**
 * Type
 */
export interface Type {
	_id: number;
	title: string;
	image: string;
	active: boolean;
	popular: boolean;
}

/**
 * Type Dropdown
 */
export interface TypeDropdown {
	_id: number;
	title: string;
}

/**
 * Type List
 */
export interface TypeList {
	data: Type[];
	total: number;
}