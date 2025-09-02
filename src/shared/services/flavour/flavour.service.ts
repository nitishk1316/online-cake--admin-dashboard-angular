import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Flavour, FlavourDropdown, FlavourPayload, ImageUpload, Message } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
  	providedIn: 'root',
})
export class FlavourService {
  /**
   * Flavour Service
	 * @params apiService
  */
  constructor(
		private apiService: ApiService,

  ) {
	}

	/**
   * Get all flavour
	 * @return ServerDataSource-  flavour list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/flavours');
  }

	/**
   * Get flavour detail by flavour id
   * @params id - flavour id
	 * @return Flavour Flavour detail
   */
	getById(id: number): Observable<Flavour> {
		return this.apiService.get(`/admin/flavours/${id}`);
  }

	/**
   * Create a new flavour
   * @params payload
	 * @return Message - success message
   */
	save(payload: FlavourPayload): Observable<Message> {
		return this.apiService.save('/admin/flavours', payload);
	}

	/**
   * Update flavour detail by flavour id
   * @params id - flavour id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: FlavourPayload): Observable<Message> {
		return this.apiService.update(`/admin/flavours/${id}`, payload);
	}

	/**
   * Upload/Update an image for flavour
   * @params file
	 * @return ImageUpload[]
   */
	uploadImage(file: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(file);
  }

	/**
   * Update status of a flavour
   * @params id - flavour id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/flavours/${id}/status`, { active: value });
  }

	/**
   * Delete a flavour
   * @params id - id
	 * @return Message - success message
   */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/flavours/${id}`);
	}

	/**
   * Get all flavour as list
	 * @return FlavourDropdown[] - flavour list
   */
	getList(): Observable<FlavourDropdown[]> {
		return this.apiService.get('/admin/flavours/dropdown');
	}

  /**
	 * Make flavour/sub flavour dropdown for filter
	 * @params list
	 * @params defaultTitle
	 */
	makeFlavourFilter(list: FlavourDropdown[], defaultTitle?: string): FlavourDropdown[] {
		let filterList = list;
		filterList.unshift({
			_id: null,
			title: defaultTitle
		});
		return filterList;
	}

	/**
   * Convert Array to object for flavour
   * @params FlavourDropdown[] - list - Flavour list
	 * @returns Object
	 */
	arrayToObjCat(list: FlavourDropdown[]) {
		return list.reduce((acc, curr)=> (acc[curr._id] = curr.title, acc), {});
	}
}
