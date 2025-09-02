import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TitleValue, Message, DealType, Deal, TypeDropdown } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';
import { ServerDataSource, TypeService, DealService, HelperService } from 'src/shared/services';


@Component({
  selector: 'vc-list-deal',
  templateUrl: './list-deal.component.html',
  styleUrls: ['./list-deal.component.scss'],
})
export class ListDealComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  filterObj = {
    title: '',
    dealType: null,
  };
  typeObject = {};
  dealTypes: TitleValue[] = [];
  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    'title',
    'dealType',
    'value',
    'type',
    'active',
    'actions',
  ];

  constructor(
    private typeService: TypeService,
    private dealService: DealService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.typeService.getList().subscribe((response: TypeDropdown[]) => {
      this.typeObject = this.typeService.arrayToObjCat(response);
    });
    this.dataSource = this.dealService.getAll();
    this.dealTypes = this.dealService.getDealTypeList();
  }

  onDelete(type: Deal) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.dealService.delete(type._id).subscribe(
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
    this.dealService.updateStatus(id, e.checked).subscribe(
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

    if (this.filterObj.dealType)
      filter.push({ key: 'dealType', value: this.filterObj.dealType });
    this.dataSource.setFilter(filter);
  }

  /**
   * Get Deal Type Value
   * @param row
   */
  getDealTypeValue(row: Deal): string {
    let label = '-';
    if (row.dealType == DealType.UPTO_OFF) label = row.value + '%';
    else if (row.dealType == DealType.MIN_OFF) label = row.value + '%';
    else if (row.dealType == DealType.UNDER) label = row.value.toString();
    return label;
  }
}
