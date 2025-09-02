import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ImageUpload, Message, ProductDetail, ProductPayload } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';

@Injectable({
  	providedIn: 'root',
})
export class ProductService {
  /**
   * Product Service
	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
	) { }

	/**
   * Get all product
	 * @return ServerDataSource - product list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/products');
	}

	/**
   * Get product detail by product id
   * @params id - product id
	 * @return Product - Product detail
   */
	getById(id: number): Observable<ProductDetail> {
		return this.apiService.get(`/admin/products/${id}`);
	}

	/**
   * Create a new product
   * @params payload
	 * @return Message - success message
	 */
	save(payload: ProductPayload): Observable<Message> {
		return this.apiService.save('/admin/products', payload);
	}

  /**
   * Update product by product Id
   * @params id - product id
   * @params payload
	 * @return Message - success message
   */
	update(id: number, payload: ProductPayload): Observable<Message> {
		return this.apiService.update(`/admin/products/${id}`, payload);
  }

  /**
   * Upload an image for product
   * @params files
	 * @return ImageUpload[]
   */
	uploadImage(files: FileList): Observable<ImageUpload[]> {
		return this.apiService.uploadImage(files);
	}

	/**
   * Update status of a product
   * @params id - product id
   * @params value
	 * @return Message - success message
   */
	updateStatus(id: number, value): Observable<Message> {
		return this.apiService.update(`/admin/products/${id}/status`, { active: value });
	}

  /**
   * Delete a product
   * @params id - product id
	 * @return Message - success message
   */
  delete(id: number): Observable<Message> {
		return this.apiService.delete(`/admin/products/${id}`);
	}

	/**
   * Export products
   * @return Message - success message
   */
	export(): Observable<Message> {
		return this.apiService.get(`/admin/products/exports`);
	}

	/**
   * Import products
	 * @params formData
   * @return Message - success message
   */
	import(formData: FormData): Observable<Message> {
		return this.apiService.save(`/admin/products/imports`, formData);
	}

	/**
   * Download import products template
   * @return Message - success message
   */
	importTemplate(): Observable<Message> {
		return this.apiService.get(`/admin/products/imports/template`);
	}
}
