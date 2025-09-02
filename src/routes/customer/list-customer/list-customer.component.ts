import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { Message, User } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';
import { ServerDataSource, CustomerService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-list-customer',
  templateUrl: './list-customer.component.html',
  styleUrls: ['./list-customer.component.scss'],
})
export class ListCustomerComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  filterObj = {
    email: '',
  };
  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    '_id',
    'firstName',
    'lastName',
    'email',
    'mobileNumber',
    'orderPurchased',
    'registerDate',
    'blocked',
    'actions',
  ];

  constructor(
    private customerService: CustomerService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.dataSource = this.customerService.getAll();
  }

  onDelete(user: User) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.customerService.delete(user._id).subscribe(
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
    this.customerService.block(id, e.checked).subscribe(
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
    if (this.filterObj.email.length > 2 || this.filterObj.email == '')
      filter.push({ key: 'email', value: this.filterObj.email });
    this.dataSource.setFilter(filter);
  }
}
