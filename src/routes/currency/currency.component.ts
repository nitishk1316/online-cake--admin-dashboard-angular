import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Currency, CurrencyPayload, Message } from 'src/shared/classes';
import { SettingService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-currency',
  templateUrl: './currency.component.html',
  styleUrls: ['./currency.component.scss'],
})
export class CurrencyComponent implements OnInit {
  public loading: boolean = false;
  public currencyList: Currency[] = [];

  public currencyForm = new ReactiveFormGroup<CurrencyPayload>({
    code: new FormControl('', [Validators.required]),
    symbol: new FormControl({ value: '', disabled: true }, [Validators.required]),
  });

  constructor(
    private settingService: SettingService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.getAllCurrencyList();
  }

  /**
   * Get currency list
   */
  getAllCurrencyList() {
    this.loading = true;
    this.settingService.getCurrencyList().subscribe(
      (response: Currency[]) => {
        this.currencyList = response;
        this.loading = false;
        this.getDefaultCurrency();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Get default currency
   */
  getDefaultCurrency(): void {
    this.loading = true;
    this.settingService.getCurrency().subscribe(
      (response: Currency) => {
        this.currencyForm.patchValue({
          code: response.code,
          symbol: response.symbol,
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
   * Change currency symbol on change
   */
  onSelectCurrency(value: string): void {
    const selectedCurrency = this.currencyList.find((c) => c.code === value);
    if (selectedCurrency)
      this.currencyForm.value.symbol = selectedCurrency.symbol;
  }

  /**
   * Update default currency
   */
  update(): void {
    this.loading = true;
    this.settingService.updateCurrency(this.currencyForm.value.code).subscribe(
      (response: Message) => {
        this.loading = false;
        this.helperService.successMsg(response.message);
        this.getDefaultCurrency();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }
}
