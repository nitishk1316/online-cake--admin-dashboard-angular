import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FileUrl, Message, OrderAssignPayload, OrderDetail, OrderStatus, PaymentType, TitleValue } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';
import { LocaleService } from '../locale/locale.service';

@Injectable({
  	providedIn: 'root',
})
export class OrderService {
	/**
   * Order Service
	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
		private localeService: LocaleService,
	) { }

	/**
   * Get all order
	 * @return ServerDataSource - order list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/orders');
	}

	/**
   * Get order detail by order id
   * @params id - order id
	 * @return OrderDetail - Order detail
   */
	getById(id: number): Observable<OrderDetail> {
		return this.apiService.get(`/admin/orders/${id}`);
	}

	/**
   * Update status of a order
   * @params id - order id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value: string): Observable<Message> {
		return this.apiService.update(`/admin/orders/${id}/status`, { status: value });
	}

	/**
   * Update assign of a order
   * @params id - order id
   * @params value
	 * @return Message - success message
   */
	updateAssign(id: number, payload: OrderAssignPayload): Observable<Message> {
		return this.apiService.update(`/admin/orders/${id}/assign`, payload);
	}

	/**
   * Delete a order
   * @params id - order id
	 * @return Message - success message
	 */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/orders/${id}`);
	}

	/**
   * Verify payment by orderId
   * @params orderId
	 * @return Message
   */
	verifyPayment(orderId: number): Observable<Message> {
		return this.apiService.get(`/admin/orders/${orderId}/verify-payment`);
	}

	/**
   * Convert to COD
   * @params orderId
	 * @return Message
   */
	convertToCOD(orderId: number): Observable<Message> {
		return this.apiService.get(`/admin/orders/${orderId}/convert-to-cod`);
	}

	/**
	 * Get order status list
	 */
	getOrderStatusList(): TitleValue[] {
		return [
			{
				title: this.localeService.getTranslation("PLACEHOLDER_ORDER_STATUS"),
				value: ''
			},
			{
				title: this.localeService.getTranslation("LABEL_PENDING"),
				value: OrderStatus.PENDING
			},
			{
				title: this.localeService.getTranslation("LABEL_CONFIRMED"),
				value: OrderStatus.CONFIRMED
			},
			{
				title: this.localeService.getTranslation("LABEL_ON_THE_WAY"),
				value: OrderStatus.ON_THE_WAY
			},
			{
				title: this.localeService.getTranslation("LABEL_DELIVERED"),
				value: OrderStatus.DELIVERED
			},
			{
				title: this.localeService.getTranslation("LABEL_CANCELLED"),
				value: OrderStatus.CANCELLED
			}
		];
	}

	/**
	 * Get pay method list
	 */
	getPayMethodList(): TitleValue[] {
		return [
			{
				title: this.localeService.getTranslation("PLACEHOLDER_PAY_METHODS"),
				value: ''
			},
			{
				title: this.localeService.getTranslation("LABEL_COD"),
				value: PaymentType.COD
			},
			{
				title: this.localeService.getTranslation("LABEL_CARD"),
				value: PaymentType.CARD
			}
		];
	}
}
