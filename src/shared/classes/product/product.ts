/**
 * Variant
 */
 export class Variant {
	sku?: string;
	capacity: string;
	stock: number;
	originalPrice: number;
	sellingPrice: number;
	discount?: number;
}

/**
 * Product Payload
 */
export interface ProductPayload {
	title: string;
	desc: string;
	images: string[];
	thumbnail?: string;
	type: number;
	variants: Variant[];
	flavour?: number;
	occasion?: number;
}

/**
 * Product
 */
export interface Product {
	_id: number;
	title: string;
	type: number;
	active: boolean;
}

/**
 * Product Detail
 */
export interface ProductDetail {
	_id: number;
	title: string;
	desc: string;
	images: string[];
	thumbnail: string;
	type: number;
	active: boolean;
	variants: Variant[];
	flavour?: number;
	occasion?: number;
}

/**
 * Product List
 */
export interface ProductList {
	data: Product[];
	total: number;
}

/**
 * Product Out Of Stock
 */
export interface ProductOFS {
	_id: number;
	title: string;
	capacity: string;
	active: boolean;
}

/**
 * Product Out Of Stock List
 */
export interface ProductOFSList {
	data: ProductOFS[];
	total: number;
}

/**
 * Product Search Sort
 */
export interface ProductSearch {
	page?: number;
	limit?: number;
	title?: string;
	type?: number;
	sortBy?: string;
	orderBy?: number;
}