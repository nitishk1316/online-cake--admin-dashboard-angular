import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TypeDropdown, Coupon, CouponType, Message, TitleValue } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';
import { ServerDataSource, TypeService, CouponService, HelperService } from 'src/shared/services';


@Component({
  selector: 'vc-list-coupon',
  templateUrl: './list-coupon.component.html',
  styleUrls: ['./list-coupon.component.scss'],
})
export class ListCouponComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  filterObj = {
    title: '',
    couponType: null,
    type: null,
  };
  typeObject = {};
  public typeList: TypeDropdown[];
  couponTypes: TitleValue[] = [];
  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    'code',
    'couponType',
    'discount',
    'startDate',
    'endDate',
    'type',
    'active',
    'actions',
  ];

  constructor(
    private typeService: TypeService,
    private couponService: CouponService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.typeService.getList()
      .subscribe((response: TypeDropdown[]) => {
        this.typeList = response;
      });
    this.typeService.getList().subscribe((response: TypeDropdown[]) => {
      this.typeObject = this.typeService.arrayToObjCat(response);
    });
    this.dataSource = this.couponService.getAll();
    this.couponTypes = this.couponService.getCouponTypeList();
  }

  onDelete(coupon: Coupon) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.couponService.delete(coupon._id).subscribe(
          (response: Message) => {
            this.helperService.successMsg(response.message);
            this.dataSource.loadData();
          },
          (error) => {
            this.helperService.errorMsg(error.message);
            this.dataSource.stopLoader();
          }
        );
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.setPaginator(this.paginator);
    this.dataSource.setSort(this.sort);
    this.dataSource.loadData();
  }

  /**
   * Update status
   * @param id
   * @param value
   */
  updateStatus(id: number, e: MatSlideToggleChange): void {
    this.dataSource.startLoader();
    this.couponService.updateStatus(id, e.checked).subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.dataSource.loadData();
      },
      (error) => {
        this.helperService.errorMsg(error.message);
        this.dataSource.stopLoader();
      }
    );
  }

  /**
   * Filter
   */
  onFilter() {
    const filter = [];
    if (this.filterObj.title.length > 2 || this.filterObj.title == '')
      filter.push({ key: 'title', value: this.filterObj.title });

    if (this.filterObj.couponType)
      filter.push({ key: 'couponType', value: this.filterObj.couponType });

    if (this.filterObj.type)
      filter.push({ key: 'type', value: this.filterObj.type });

    this.dataSource.setFilter(filter);
  }

  /**
   * Get Coupon Type Value
   * @param row
   */
  getCouponTypeValue(row: Coupon): string {
    let label = row.discount.toString();
    if (row.couponType == CouponType.PERCENTAGE) label += '%';
    return label;
  }
}
