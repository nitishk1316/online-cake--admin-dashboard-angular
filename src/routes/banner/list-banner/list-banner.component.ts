import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { Banner, BannerType, TypeDropdown, Message, TitleValue } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';
import { BannerService, TypeService, HelperService, ServerDataSource } from 'src/shared/services';

@Component({
  selector: 'vc-list-banner',
  templateUrl: './list-banner.component.html',
  styleUrls: ['./list-banner.component.scss'],
})
export class ListBannerComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  filterObj = {
    title: '',
    bannerType: null,
  };
  typeObject = {};
  bannerTypes: TitleValue[] = [];
  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    'title',
    'bannerType',
    'bannerTypeValue',
    'active',
    'actions',
  ];

  constructor(
    private typeService: TypeService,
    private bannerService: BannerService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.typeService.getList().subscribe((response: TypeDropdown[]) => {
      this.typeObject = this.typeService.arrayToObjCat(response);
    });
    this.dataSource = this.bannerService.getAll();
    this.bannerTypes = this.bannerService.getBannerTypeList();
  }

  onDelete(banner: Banner) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.bannerService.delete(banner._id).subscribe(
          (response: Message) => {
            this.helperService.successMsg(response.message);
            this.dataSource.loadData();
          },
          (error) => {
            this.dataSource.startLoader();
            this.helperService.errorMsg(error.message);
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
   * @params id
   * @params value
   */
  updateStatus(id: number, e: MatSlideToggleChange): void {
    this.dataSource.startLoader();
    this.bannerService.updateStatus(id, e.checked).subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.dataSource.loadData();
      },
      (error) => {
        this.dataSource.startLoader();
        this.helperService.errorMsg(error.message);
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

    if (this.filterObj.bannerType)
      filter.push({ key: 'bannerType', value: this.filterObj.bannerType });
    this.dataSource.setFilter(filter);
  }

  /**
   * Get Banner Type Value
   * @params row
   */
  getBannerTypeValue(row: Banner): string {
		let label = '-';
    if (row.bannerType == BannerType.TYPE) label = this.typeObject[row.type];
    else if (row.bannerType == BannerType.EXTERNAL) label = row.link;
    return label;
  }
}
