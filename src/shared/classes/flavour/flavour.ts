/**
 * Flavour Payload
 */
export interface FlavourPayload {
	title: string;
	image: string;
	popular: boolean;
}

/**
 * Flavour
 */
export interface Flavour {
	_id: number;
	title: string;
	image: string;
	active: boolean;
	popular: boolean;
}

/**
 * Flavour Dropdown
 */
export interface FlavourDropdown {
	_id: number;
	title: string;
}

/**
 * Flavour List
 */
export interface FlavourList {
	data: Flavour[];
	total: number;
}