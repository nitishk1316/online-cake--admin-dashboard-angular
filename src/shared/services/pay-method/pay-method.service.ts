import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Message, PayMethod } from 'src/shared/classes';
import { ApiService } from '../api/api.service';

@Injectable({
  	providedIn: 'root',
})
export class PayMethodService {
	/**
   * Pay Method Service
	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
	) { }

	/**
   * Get all pay method
	 * @return Pay[]
   */
	getAll(): Observable<PayMethod[]>  {
		return this.apiService.get('/admin/pay-methods');
	}
	/**
   * Update status of a pay method
   * @params id - pay method id
   * @params boolean
	 * @return Message - success message
   */
	updateStatus(id: string, value): Observable<Message> {
		return this.apiService.update(`/admin/pay-methods/${id}/status`, { active: value });
	}
}
