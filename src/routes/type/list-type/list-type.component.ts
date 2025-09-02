import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { Type, Message } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';
import { TypeService, HelperService, ServerDataSource } from 'src/shared/services';

@Component({
  selector: 'vc-list-type',
  templateUrl: './list-type.component.html',
  styleUrls: ['./list-type.component.scss'],
})
export class ListTypeComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  filterObj = {
    title: '',
  };
  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    '_id',
    'title',
    'active',
		'popular',
    'actions',
  ];

  constructor(
    private typeService: TypeService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.dataSource = this.typeService.getAll();
  }

  onDelete(type: Type) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.typeService.delete(type._id).subscribe(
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
   * @params id
   * @params value
   */
  updateStatus(id: number, e: MatSlideToggleChange): void {
    this.dataSource.startLoader();
    this.typeService.updateStatus(id, e.checked).subscribe(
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
    this.dataSource.setFilter(filter);
  }
}
