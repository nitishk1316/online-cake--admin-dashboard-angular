import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Type, TypeDropdown, TypePayload, ImageUpload, Message } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
  	providedIn: 'root',
})
export class TypeService {
  /**
   * Type Service
	 * @params apiService
  */
  constructor(
		private apiService: ApiService,

  ) {
	}

	/**
   * Get all type
	 * @return ServerDataSource-  type list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/types');
  }

	/**
   * Get type detail by type id
   * @params id - type id
	 * @return Type Type detail
   */
	getById(id: number): Observable<Type> {
		return this.apiService.get(`/admin/types/${id}`);
  }

	/**
   * Create a new type
   * @params payload
	 * @return Message - success message
   */
	save(payload: TypePayload): Observable<Message> {
		return this.apiService.save('/admin/types', payload);
	}

	/**
   * Update type detail by type id
   * @params id - type id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: TypePayload): Observable<Message> {
		return this.apiService.update(`/admin/types/${id}`, payload);
	}

	/**
   * Upload/Update an image for type
   * @params file
	 * @return ImageUpload[]
   */
	uploadImage(file: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(file);
  }

	/**
   * Update status of a type
   * @params id - type id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/types/${id}/status`, { active: value });
  }

	/**
   * Delete a type
   * @params id - id
	 * @return Message - success message
   */
	delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/types/${id}`);
	}

	/**
   * Get all types as list
	 * @return TypeDropdown[] - type list
   */
	getList(): Observable<TypeDropdown[]> {
		return this.apiService.get('/admin/types/dropdown');
	}

  /**
	 * Make type/sub type dropdown for filter
	 * @params list
	 * @params defaultTitle
	 */
	makeTypeFilter(list: TypeDropdown[], defaultTitle?: string): TypeDropdown[] {
		let filterList = list;
		filterList.unshift({
			_id: null,
			title: defaultTitle
		});
		return filterList;
	}

	/**
   * Convert Array to object for type
   * @params TypeDropdown[] - list - Type list
	 * @returns Object
	 */
	arrayToObjCat(list: TypeDropdown[]) {
		return list.reduce((acc, curr)=> (acc[curr._id] = curr.title, acc), {});
	}
}
