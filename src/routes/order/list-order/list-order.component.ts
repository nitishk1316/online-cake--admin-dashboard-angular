import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { Message, Order, TitleValue } from 'src/shared/classes';
import { HelperService, OrderService, ServerDataSource } from 'src/shared/services';
import { VcConfirmDialogComponent } from 'src/shared/components';


@Component({
  selector: 'vc-list-order',
  templateUrl: './list-order.component.html',
  styleUrls: ['./list-order.component.scss'],
})
export class ListOrderComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  filterObj = {
    id: '',
    status: '',
    method: '',
  };
  statusList: TitleValue[] = [];
  payMethodList: TitleValue[] = [];
  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    '_id',
    'status',
    'grandTotal',
    'method',
		'isAssigned',
    'slot',
    'actions',
  ];

  constructor(
    private orderService: OrderService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.dataSource = this.orderService.getAll();
    this.statusList = this.orderService.getOrderStatusList();
    this.payMethodList = this.orderService.getPayMethodList();
  }

  onDelete(order: Order) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.orderService.delete(order._id).subscribe(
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
    this.dataSource.loadData();
  }

  /**
   * Filter
   */
  onFilter() {
    const filter = [];
    if (this.filterObj.id.length > 2 || this.filterObj.id == '')
      filter.push({ key: 'id', value: this.filterObj.id });

    if (this.filterObj.status)
      filter.push({ key: 'status', value: this.filterObj.status });

    if (this.filterObj.method)
      filter.push({ key: 'method', value: this.filterObj.method });
    this.dataSource.setFilter(filter);
  }
}
