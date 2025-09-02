import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Banner, BannerPayload, BannerType, ImageUpload, Message, TitleValue } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';
import { LocaleService } from '../locale/locale.service';

@Injectable({
  	providedIn: 'root',
})
export class BannerService {
  /**
   * Banner Service
	 * @params apiService
  */
  constructor(
		private apiService: ApiService,
		private localeService: LocaleService,
  ) {
	}

	/**
   * Get all banner
	 * @return ServerDataSource-  banner list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/banners');
  }

	/**
   * Get banner detail by banner id
   * @params id - banner id
	 * @return Banner detail
   */
	getById(id: number): Observable<Banner> {
		return this.apiService.get(`/admin/banners/${id}`);
  }

	/**
   * Create a new banner
   * @params payload
	 * @return Message - success message
   */
	save(payload: BannerPayload): Observable<Message> {
		return this.apiService.save('/admin/banners', payload);
	}

	/**
   * Update banner detail by banner id
   * @params id - banner id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: BannerPayload): Observable<Message> {
		return this.apiService.update(`/admin/banners/${id}`, payload);
	}

	/**
   * Upload/Update an image for banner
   * @params file
	 * @return ImageUpload[]
   */
	uploadImage(file: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(file);
  }

	/**
   * Update status of a banner
   * @params id - banner id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/banners/${id}/status`, { active: value });
  }

	/**
   * Delete a banner
   * @params id - id
	 * @return Message - success message
   */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/banners/${id}`);
	}

	/**
	 * Get banner type list
	 */
	getBannerTypeList(): TitleValue[] {
		return [
			{
				title: this.localeService.getTranslation("PLACEHOLDER_BANNER_TYPE"),
				value: ''
			},
			{
				title: this.localeService.getTranslation("LABEL_NONE"),
				value: BannerType.NONE
			},
			{
				title: this.localeService.getTranslation("LABEL_TYPE"),
				value: BannerType.TYPE
			},
			{
				title: this.localeService.getTranslation("LABEL_EXTERNAL"),
				value: BannerType.EXTERNAL
			}
		];
	}
}
