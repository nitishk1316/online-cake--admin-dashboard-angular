import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TypeDropdown, Coupon, CouponPayload, CouponType, Message, TitleValue } from 'src/shared/classes';
import { TypeService, CouponService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-add-edit-coupon',
  templateUrl: './add-edit-coupon.component.html',
  styleUrls: ['./add-edit-coupon.component.scss'],
})
export class AddEditCouponComponent implements OnInit {
  @ViewChild('file', { read: ElementRef }) file: ElementRef;

  public couponForm = new ReactiveFormGroup<CouponPayload>({
    code: new FormControl('', [Validators.required]),
    couponType: new FormControl(CouponType.AMOUNT, [Validators.required]),
    discount: new FormControl(0, [Validators.required]),
    minAmount: new FormControl(0, [Validators.required]),
    maxDiscount: new FormControl(0),
    startDate: new FormControl(new Date(), [Validators.required]),
    endDate: new FormControl(new Date(), [Validators.required]),
    type: new FormControl(null, [Validators.required]),
  });
  public couponTypes: TitleValue[] = [];
  public typeList: TypeDropdown[];
  public id: number;
  public edit: boolean = false;
  public loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private typeService: TypeService,
    private couponService: CouponService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.typeService.getList()
      .subscribe((response: TypeDropdown[]) => {
        this.typeList = response;
      });
    this.couponTypes = this.couponService.getCouponTypeList();
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.couponService.getById(this.id).subscribe(
          (response: Coupon) => {
            this.edit = true;
            this.couponForm.patchValue({
              code: response.code,
              couponType: response.couponType,
              discount: response.discount,
              minAmount: response.minAmount,
              maxDiscount: response.maxDiscount,
              startDate: response.startDate,
              endDate: response.endDate,
              type: response.type,
            });
            this.loading = false;
          },
          (error) => {
            this.loading = false;
            this.helperService.goToPage('/coupons');
          }
        );
      }
    });
  }

  openFile() {
    this.file.nativeElement.click();
  }

  /**
   * Add or update event
   */
  save(): void {
    if (this.id) {
      this.loading = true;
      this.couponService.update(this.id, this.couponForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/coupons');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.couponService.save(this.couponForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/coupons');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }
}
