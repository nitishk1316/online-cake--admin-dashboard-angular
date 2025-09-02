import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Coupon, CouponPayload, Message, ImageUpload, TitleValue, CouponType } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';
import { LocaleService } from '../locale/locale.service';

@Injectable({
  	providedIn: 'root',
})
export class CouponService {
  /**
   * Coupon Service
	 * @params apiService
  */
  constructor(
		private apiService: ApiService,
		private localeService: LocaleService,
  ) {
	}

	/**
   * Get all coupon
	 * @return ServerDataSource-  coupon list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/coupons');
  }

	/**
   * Get coupon detail by coupon id
   * @params id - coupon id
	 * @return Coupon detail
   */
	getById(id: number): Observable<Coupon> {
		return this.apiService.get(`/admin/coupons/${id}`);
  }

	/**
   * Create a new coupon
   * @params payload
	 * @return Message - success message
   */
	save(payload: CouponPayload): Observable<Message> {
		return this.apiService.save('/admin/coupons', payload);
	}

	/**
   * Update coupon detail by coupon id
   * @params id - coupon id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: CouponPayload): Observable<Message> {
		return this.apiService.update(`/admin/coupons/${id}`, payload);
	}

	/**
   * Upload/Update an image for coupon
   * @params file
	 * @return ImageUpload[]
   */
	uploadImage(file: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(file);
  }

	/**
   * Update status of a coupon
   * @params id - coupon id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/coupons/${id}/status`, { active: value });
  }

	/**
   * Delete a coupon
   * @params id - id
	 * @return Message - success message
   */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/coupons/${id}`);
	}

	/**
	 * Get coupon type list
	 */
	getCouponTypeList(): TitleValue[] {
		return [
			{
				title: this.localeService.getTranslation("PLACEHOLDER_COUPON_TYPE"),
				value: ''
			},
			{
				title: this.localeService.getTranslation("LABEL_AMOUNT"),
				value: CouponType.AMOUNT
			},
			{
				title: this.localeService.getTranslation("LABEL_PERCENTAGE"),
				value: CouponType.PERCENTAGE
			},
		];
	}
}
