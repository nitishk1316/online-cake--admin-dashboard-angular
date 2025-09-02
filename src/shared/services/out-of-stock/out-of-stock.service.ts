import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
	providedIn: 'root'
})
export class OutOfStockService {
	/**
	 * Out Of Stock Service
	 * @params apiService
	 */
 	constructor(
		private apiService: ApiService,
	) {
	}

	/**
	 * Get all Out Of Stock
	 * @return ServerDataSource-  Out Of Stock list as ServerDataSource
	 */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/products/out-of-stocks');
	}
}
