import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PagePayload, Message, Page } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
  	providedIn: 'root',
})
export class PageService {
  /**
   * Page Service
	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
  ) {
	}

	/**
   * Get all pages
	 * @return ServerDataSource-  page list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/pages');
  	}

	/**
   * Get page detail by page id
   * @params id - page id
	 * @return Page - Page detail
  */
	getById(id: string): Observable<Page> {
		return this.apiService.get(`/admin/pages/${id}`);
  	}

	/**
   * Update page detail by page id
   * @params id - page id
   * @params payload
	 * @return Message - success message
   */
	update(id: string, payload: PagePayload): Observable<Message> {
		return this.apiService.update(`/admin/pages/${id}`, payload);
	}

	/**
   * Update status of a page
   * @params id - page id
   * @params value
	 * @return Message - success message
  */
	updateStatus(id: string, value): Observable<Message> {
		return this.apiService.update(`/admin/pages/${id}/status`, { active: value });
  }
}
