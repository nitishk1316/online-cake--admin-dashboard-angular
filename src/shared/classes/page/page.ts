/**
 * Page Payload
 */
export interface PagePayload {
	title: string;
	desc: string;
}

/**
 * Page
 */
export interface Page {
	_id: string;
	title: string;
	desc: string;
	url: string;
	active: boolean;
}

/**
 * Page List
 */
export interface PageList {
	data: Page[];
	total: number;
}