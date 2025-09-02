import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Currency, DeliveryCoverage, DeliveryCoveragePayload, DeliveryTax, DeliveryTaxPayload, Message, Store, StorePayload, TaxType, TitleValue } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { LocaleService } from '../locale/locale.service';

@Injectable({
  	providedIn: 'root',
})
export class SettingService {
	/**
   * Setting Service
	 * @params apiService
   */
  constructor(
		private apiService: ApiService,
		private localeService: LocaleService,
	) {
	}

	/**
   * Get selected currency
	 * @return Currency - Currency detail
   */
	getCurrency(): Observable<Currency> {
		return this.apiService.get('/admin/settings/currencies');
	}

	/**
   * Get currency list
	 * @return Currency[] currency list
	 */
	getCurrencyList(): Observable<Currency[]> {
		return this.apiService.get('/admin/settings/currencies/list');
	}

	/**
   * Update default currency
   * @params code - currency code
   * @return Message - success message
   */
	updateCurrency(code: string): Observable<Message> {
		return this.apiService.update(`/admin/settings/currencies/${code}`, {});
	}

	/**
   * Get store info
	 * @return Store - Store info
   */
	getStore(): Observable<Store> {
		return this.apiService.get('/admin/settings/store');
	}

	/**
   * Update store info
   * @params payload
	 * @return Message - success message
  */
	updateStore(payload: StorePayload): Observable<Message> {
		return this.apiService.update(`/admin/settings/store`, payload);
	}

	/**
   * Get Delivery & Tax info
	 * @return DeliveryTax - Delivery & Tax info
   */
	getDeliveryTax(): Observable<DeliveryTax> {
		return this.apiService.get('/admin/settings/delivery-tax');
	}

	/**
   * Update Delivery & Tax info
   * @params payload
   * @return Message - success message
   */
  updateDeliveryTax(payload: DeliveryTaxPayload): Observable<Message> {
		return this.apiService.update(`/admin/settings/delivery-tax`, payload);
	}

	/**
   * Get Delivery Coverage info
	 * @return DC - Delivery Coverage info
   */
	getDeliveryCoverage(): Observable<DeliveryCoverage> {
		return this.apiService.get('/admin/delivery-coverage');
	}

	/**
   * Update Delivery Coverage
   * @params payload
   * @return Message - success message
   */
	updateDeliveryCoverage(payload: DeliveryCoveragePayload): Observable<Message> {
		return this.apiService.update('/admin/delivery-coverage', payload);
	}

	/**
	 * Get tax type list
	 */
	getTaxTypeList(): TitleValue[] {
		return [
			{
				title: this.localeService.getTranslation("LABEL_INCLUDED"),
				value: TaxType.INCLUDED
			},
			{
				title: this.localeService.getTranslation("LABEL_EXCLUDED"),
				value: TaxType.EXCLUDED
			}
		];
	}
}
