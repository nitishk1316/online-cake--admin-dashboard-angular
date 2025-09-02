/**
 * Occasion Payload
 */
export interface OccasionPayload {
	title: string;
	image: string;
	popular: boolean;
}

/**
 * Occasion
 */
export interface Occasion {
	_id: number;
	title: string;
	image: string;
	active: boolean;
	popular: boolean;
}

/**
 * Occasion Dropdown
 */
export interface OccasionDropdown {
	_id: number;
	title: string;
}

/**
 * Occasion List
 */
export interface OccasionList {
	data: Occasion[];
	total: number;
}