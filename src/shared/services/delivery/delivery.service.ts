import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Delivery, DeliveryPayload, Message } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
  providedIn: 'root'
})
export class DeliveryService {
	/**
	 * Delivery Service
	 * @params apiService
	 */
	constructor(
		private apiService: ApiService,
		) {
	}

	/**
	 * Get all delivery
	 * @return ServerDataSource - delivery list as ServerDataSource
	 */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/delivery');
	}

	/**
   * Get delivery detail by delivery id
   * @params id - delivery id
	 * @return DeliveryAdmin Delivery detail
   */
	getById(id: number): Observable<Delivery> {
		return this.apiService.get(`/admin/delivery/${id}`);
  }

	/**
	 * Get all delivery list
	 * @return ServerDataSource[]
	 */
	 getList(): Observable<Delivery[]> {
		return this.apiService.get('/admin/delivery/list');
	}

	/**
   * Create a new delivery
   * @params payload
	 * @return Message - success message
   */
	save(payload: DeliveryPayload): Observable<Message> {
		return this.apiService.save('/admin/delivery/create', payload);
	}

	/**
   * Update delivery detail by delivery id
   * @params id - delivery id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: DeliveryPayload): Observable<Message> {
		return this.apiService.update(`/admin/delivery/${id}`, payload);
	}

	/**
	 * Block delivery
	 * @params id - delivery id
	 * @params value
	 * @return Message - success message
	 */
	block(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/delivery/${id}/block`, { active: value });
		}

	/**
	 * Delete a delivery
	 * @params id - delivery id
	 * @return Message - success message
	 */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/delivery/${id}`);
	}

	/**
	 * Get all order by delivery
	 * @params deliveryId - delivery id
	 * @return ServerDataSource - order list as ServerDataSource
	 */
	getAllOrder(deliveryId: number): ServerDataSource {
		return this.apiService.getAllConfig(`/admin/orders/delivery/${deliveryId}`);
	}
}
