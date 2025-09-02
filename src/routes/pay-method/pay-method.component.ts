import { Component, OnInit } from '@angular/core';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { Message, PayMethod } from 'src/shared/classes';
import { PayMethodService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-pay-method',
  templateUrl: './pay-method.component.html',
  styleUrls: ['./pay-method.component.scss'],
})
export class PayMethodComponent implements OnInit {
  public payMethods: PayMethod[] = [];
  public loading: boolean = false;

  constructor(
    private pmService: PayMethodService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.getAll();
  }

  /**
   * Get all pay methods
   */
  getAll(): void {
    this.loading = true;
    this.pmService.getAll().subscribe(
      (response: PayMethod[]) => {
        this.payMethods = response;
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update status
   * @param id
   * @param e
   */
  updateStatus(method: string, e: MatSlideToggleChange): void {
    this.loading = true;
    this.pmService.updateStatus(method, e.checked).subscribe(
      (response: Message) => {
        this.loading = false;
        this.helperService.successMsg(response.message);
        this.getAll();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }
}
