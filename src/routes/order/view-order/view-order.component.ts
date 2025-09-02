import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatSelectChange } from '@angular/material/select';
import { Delivery, FileUrl, Message, OrderDetail, OrderStatus, TitleValue } from 'src/shared/classes';
import { DeliveryService } from 'src/shared/services/delivery/delivery.service';
import { HelperService, OrderService } from 'src/shared/services';

@Component({
  selector: 'vc-view-order',
  templateUrl: './view-order.component.html',
  styleUrls: ['./view-order.component.scss'],
})
export class ViewOrderComponent implements OnInit {
  public id: number;
  public loading: boolean = false;
  public selectedStatus: string;
	public orderAssign: number;
	public statusList: TitleValue[] = [];
  public order: OrderDetail;
  public displayedColumns: string[] = [
    'title',
		'message',
		'eggless',
    'capacity',
    'quantity',
    'sellingPrice',
    'total',
  ];
  public displayedSubTotalColumns = [
    'emptyFooter',
    'emptyFooter',
    'emptyFooter',
    'subTotalTitle',
    'subTotal',
  ];
  public displayedTotalColumns = [
    'emptyFooter',
    'emptyFooter',
    'emptyFooter',
    'allTotalTitle',
    'allTotal',
  ];
  public displayedDeliveryColumns = [
    'emptyFooter',
    'emptyFooter',
    'emptyFooter',
    'deliveryChargeTitle',
    'deliveryCharge',
  ];
  public displayedCouponColumns = [
    'emptyFooter',
    'emptyFooter',
    'emptyFooter',
    'couponTitle',
    'coupon',
  ];
	public displayedTaxColumns = [
    'emptyFooter',
    'emptyFooter',
    'emptyFooter',
    'taxTitle',
    'tax',
  ];
	public displayedWalletColumns = [
    'emptyFooter',
    'emptyFooter',
    'emptyFooter',
    'walletTitle',
    'walletAmount',
  ];
	public deliveryList: Delivery[] = [];

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
		private deliveryService: DeliveryService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.statusList = this.orderService.getOrderStatusList();
    this.statusList.shift();
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.orderDetail();
      } else this.helperService.goToPage('/orders');
    });
  }

  /**
   * Get order detail
   */
  orderDetail() {
    this.loading = true;
    this.orderService.getById(this.id).subscribe(
      (response: OrderDetail) => {
        this.order = response;
        this.selectedStatus = this.order.status;
				if (this.selectedStatus == OrderStatus.CONFIRMED) {
					this.deliveryService.getList().subscribe((list:  Delivery[]) => {
						this.deliveryList = list;
					});
				}
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.goToPage('/orders');
      }
    );
  }

  /**
   * Update order status
   */
  updateStatus() {
    this.loading = true;
    this.orderService
      .updateStatus(this.order._id, this.selectedStatus)
      .subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.orderDetail();
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
  }

	/**
	 * Assign order to delivery
	 * @param e
	 */
	assignOrder(e: MatSelectChange) {
		if (e.value) {
			const delivery = this.deliveryList.find(d => d._id == e.value);
			if (delivery) {
				const name = `${delivery.firstName} ${delivery.lastName}`
				this.loading = false;
				this.orderService.updateAssign(this.id, { _id: delivery._id, name: name })
					.subscribe((response: Message) => {
						this.loading = false;
							this.helperService.successMsg(response.message);
							this.orderDetail();
					}, (error) => {
						this.loading = false;
						this.helperService.errorMsg(error.message);
					})
			}
		}
	}

	/**
	 * Verify Payment
	 */
	verifyPayment() {
		this.loading = true;
    this.orderService.verifyPayment(this.order._id)
      .subscribe((response: Message) => {
				this.loading = false;
				this.orderDetail();
			}, (error) => {
				this.loading = false;
				this.helperService.errorMsg(error.message);
			});
	}

	/**
	 * Convert To COD
	 */
	convertToCOD() {
		this.loading = true;
    this.orderService.convertToCOD(this.order._id)
      .subscribe((response: Message) => {
				this.loading = false;
				this.orderDetail();
			}, (error) => {
				this.loading = false;
				this.helperService.errorMsg(error.message);
			});
	}
}
