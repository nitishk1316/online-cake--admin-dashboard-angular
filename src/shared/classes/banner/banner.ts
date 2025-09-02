/**
 * Banner Type
 */
export enum BannerType {
	NONE = 'NONE',
	TYPE = 'TYPE',
	EXTERNAL = 'EXTERNAL'
}


/**
 * Create Banner Payload
 */
export interface BannerPayload {
	title: string;
	image: string;
	bannerType: string;
	type?: number;
	link?: string;
}

/**
 * Banner
 */
export interface Banner {
	_id: number;
	active: boolean;
	title: string;
	image: string;
	bannerType: string;
	type: number;
	link: string;
}

/**
 * Banner List
 */
export interface BannerList {
	data: Banner[];
	total: number;
}