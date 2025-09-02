import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Message, Slot, SlotPayload, TimeSlot } from 'src/shared/classes';
import { ApiService } from '../api/api.service';

@Injectable({
  	providedIn: 'root',
})
export class DeliverySlotService {
	/**
   * Delivery Slot Service
	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
	) {
	}

	/**
   * Get all delivery slots
	 * @return Slot[] - List of delivery slots
  */
	getAll(): Observable<Slot[]> {
		return this.apiService.get('/admin/delivery-slots');
	}

	/**
   * Update slot by day id
   * @params id - day id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: SlotPayload): Observable<Message> {
		return this.apiService.update(`/admin/delivery-slots/${id}`, payload);
	}

	/**
   * Get Time slot for dropdown
	 * @return TimeSlot[] - List of time slots
   */
	getTimeList(): TimeSlot[] {
  		const list = [];
		for (let i = 0; i <= 1440; i += 30) {
			const h = Math.floor(i / 60);
			const m = i % 60;
			const mins = m < 10 ? '0' + m : m;
			const hours = (h < 10 ? '0' + h : h);
			list.push({ key: i, value: hours + ':' + mins });
		}
		return list;
	}
}
