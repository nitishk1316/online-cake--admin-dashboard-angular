import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Occasion, OccasionDropdown, OccasionPayload, Message, ImageUpload } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
  	providedIn: 'root',
})
export class OccasionService {
  /**
   * Occasion Service
	 * @params apiService
  */
  constructor(
		private apiService: ApiService,

  ) {
	}

	/**
   * Get all occasion
	 * @return ServerDataSource-  occasion list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/occasions');
  }

	/**
   * Get occasion detail by occasion id
   * @params id - occasion id
	 * @return Occasion Occasion detail
   */
	getById(id: number): Observable<Occasion> {
		return this.apiService.get(`/admin/occasions/${id}`);
  }

	/**
   * Create a new occasion
   * @params payload
	 * @return Message - success message
   */
	save(payload: OccasionPayload): Observable<Message> {
		return this.apiService.save('/admin/occasions', payload);
	}

	/**
   * Update occasion detail by occasion id
   * @params id - occasion id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: OccasionPayload): Observable<Message> {
		return this.apiService.update(`/admin/occasions/${id}`, payload);
	}

	/**
   * Upload/Update an image for occasion
   * @params file
	 * @return ImageUpload[]
   */
	 uploadImage(file: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(file);
  }

	/**
   * Update status of a occasion
   * @params id - occasion id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/occasions/${id}/status`, { active: value });
  }

	/**
   * Delete a occasion
   * @params id - id
	 * @return Message - success message
   */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/occasions/${id}`);
	}

	/**
   * Get all occasion as list
	 * @return OccasionDropdown[] - occasion list
   */
	getList(): Observable<OccasionDropdown[]> {
		return this.apiService.get('/admin/occasions/dropdown');
	}

  /**
	 * Make occasion/sub occasion dropdown for filter
	 * @params list
	 * @params defaultTitle
	 */
	makeOccasionFilter(list: OccasionDropdown[], defaultTitle?: string): OccasionDropdown[] {
		let filterList = list;
		filterList.unshift({
			_id: null,
			title: defaultTitle
		});
		return filterList;
	}

	/**
   * Convert Array to object for occasion
   * @params OccasionDropdown[] - list - Occasion list
	 * @returns Object
	 */
	arrayToObjCat(list: OccasionDropdown[]) {
		return list.reduce((acc, curr)=> (acc[curr._id] = curr.title, acc), {});
	}
}
