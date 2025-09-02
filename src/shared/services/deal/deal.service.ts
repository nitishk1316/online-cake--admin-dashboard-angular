import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Deal, DealPayload, Message, ImageUpload, TitleValue, DealType } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';
import { LocaleService } from '../locale/locale.service';

@Injectable({
  	providedIn: 'root',
})
export class DealService {
  /**
   * Deal Service
	 * @params apiService
  */
  constructor(
		private apiService: ApiService,
		private localeService: LocaleService,
  ) {
	}

	/**
   * Get all deal
	 * @return ServerDataSource-  deal list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/deals');
  }

	/**
   * Get deal detail by deal id
   * @params id - deal id
	 * @return Deal Deal detail
   */
	getById(id: number): Observable<Deal> {
		return this.apiService.get(`/admin/deals/${id}`);
  }

	/**
   * Create a new deal
   * @params payload
	 * @return Message - success message
   */
	save(payload: DealPayload): Observable<Message> {
		return this.apiService.save('/admin/deals', payload);
	}

	/**
   * Update deal detail by deal id
   * @params id - deal id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: DealPayload): Observable<Message> {
		return this.apiService.update(`/admin/deals/${id}`, payload);
	}

	/**
   * Upload/Update an image for deal
   * @params file
	 * @return ImageUpload[]
   */
	uploadImage(file: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(file);
  }

	/**
   * Update status of a deal
   * @params id - deal id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/deals/${id}/status`, { active: value });
  }

	/**
   * Delete a deal
   * @params id - id
	 * @return Message - success message
   */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/deals/${id}`);
	}

	/**
	 * Get deal type list
	 */
	getDealTypeList(): TitleValue[] {
		return [
			{
				title: this.localeService.getTranslation("PLACEHOLDER_DEAL_TYPE"),
				value: ''
			},
			{
				title: this.localeService.getTranslation("LABEL_UPTO_OFF"),
				value: DealType.UPTO_OFF
			},
			{
				title: this.localeService.getTranslation("LABEL_MIN_OFF"),
				value: DealType.MIN_OFF
			},
			{
				title: this.localeService.getTranslation("LABEL_UNDER"),
				value: DealType.UNDER
			}
		];
	}
}
