import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Message } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
	providedIn: 'root',
})
export class CustomerService {
	/**
	 * Customer Service
	 * @params apiService
	 */
	constructor(
		private apiService: ApiService,
		) {
	}

	/**
	 * Get all customer
	 * @return ServerDataSource - customer list as ServerDataSource
	 */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/customers');
	}

	/**
	 * Block customer
	 * @params id - customer id
	 * @params value
	 * @return Message - success message
	 */
	block(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/customers/${id}/block`, { active: value });
		}

	/**
	 * Delete a customer
	 * @params id - customer id
	 * @return Message - success message
	 */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/customers/${id}`);
	}

	/**
	 * Get all order by customer
	 * @params customerId - customer id
	 * @return ServerDataSource - order list as ServerDataSource
	 */
	getAllOrder(customerId: number): ServerDataSource {
		return this.apiService.getAllConfig(`/admin/orders/customers/${customerId}`);
	}
}
