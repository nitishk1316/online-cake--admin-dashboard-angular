import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { DeliveryTax, DeliveryTaxPayload, Message, TaxType, TitleValue } from 'src/shared/classes';
import { SettingService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-delivery-tax',
  templateUrl: './delivery-tax.component.html',
  styleUrls: ['./delivery-tax.component.scss'],
})
export class DeliveryTaxComponent implements OnInit {
  public loading: boolean = false;
  public deliveryTaxForm = new ReactiveFormGroup<DeliveryTaxPayload>({
    minimumForFree: new FormControl(0, [Validators.required]),
    deliveryCharges: new FormControl(0, [Validators.required]),
    taxType: new FormControl(TaxType.INCLUDED, [Validators.required]),
    tax: new ReactiveFormGroup({
      title: new FormControl('', [Validators.required]),
      percent: new FormControl(0, [Validators.required]),
    }),
  });

  public taxTypes: TitleValue[] = [];

  constructor(
    private settingService: SettingService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.taxTypes = this.settingService.getTaxTypeList();
    this.getDeliveryTax();
  }

  /**
   * Get Delivery charge and tax
   */
  getDeliveryTax() {
    this.loading = true;
    this.settingService.getDeliveryTax().subscribe(
      (response: DeliveryTax) => {
        this.deliveryTaxForm.patchValue({
          minimumForFree: response.minimumForFree,
          deliveryCharges: response.deliveryCharges,
          taxType: response.taxType,
          tax: response.tax,
        });
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update Delivery charge and tax
   */
  update(): void {
    this.loading = true;
    this.settingService.updateDeliveryTax(this.deliveryTaxForm.value).subscribe(
      (response: Message) => {
        this.loading = false;
        this.helperService.successMsg(response.message);
        this.getDeliveryTax();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }
}
