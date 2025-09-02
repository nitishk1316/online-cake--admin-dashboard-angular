import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TypeService, HelperService, LocaleService, ServerDataSource, OccasionService } from 'src/shared/services';
import { Message, Occasion } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';

@Component({
  selector: 'vc-list-occasion',
  templateUrl: './list-occasion.component.html',
  styleUrls: ['./list-occasion.component.scss'],
})
export class ListOccasionComponent implements OnInit, AfterViewInit {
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
    private occasionService: OccasionService,
    private helperService: HelperService,
    private localeService: LocaleService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.dataSource = this.occasionService.getAll();
  }

  onDelete(occasion: Occasion) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.occasionService.delete(occasion._id).subscribe(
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
    this.occasionService.updateStatus(id, e.checked).subscribe(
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
