import {
  Component,
  AfterViewInit,
  ViewChild,
  OnInit,
  ElementRef,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TypeDropdown, Message, Product } from 'src/shared/classes';
import { TypeService, HelperService, LocaleService, ProductService, ServerDataSource } from 'src/shared/services';
import { VcConfirmDialogComponent } from 'src/shared/components';

@Component({
  selector: 'vc-list-product',
  templateUrl: './list-product.component.html',
  styleUrls: ['./list-product.component.scss'],
})
export class ListProductComponent implements OnInit, AfterViewInit {
  @ViewChild('importFile', { read: ElementRef }) importFile: ElementRef;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  filterObj = {
    title: '',
    type: null,
  };
  typeObject = {};
	typeList: TypeDropdown[] = [];

  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    'title',
    'type',
    'active',
    'actions',
  ];

  constructor(
    private typeService: TypeService,
	  private productService: ProductService,
    private helperService: HelperService,
    private localeService: LocaleService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.typeService.getList().subscribe((response: TypeDropdown[]) => {
			this.typeList = response;
			this.typeList.unshift({
				title: this.localeService.getTranslation('PLACEHOLDER_TYPE'),
				_id: null,
			});
			this.typeObject = this.typeService.arrayToObjCat(response);
		});

	  this.dataSource = this.productService.getAll();
  }

  onDelete(product: Product) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.productService.delete(product._id).subscribe(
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
    this.productService.updateStatus(id, e.checked).subscribe(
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
  onFilter(key?: string) {
    const filter = [];
	  if (this.filterObj.title.length > 2 || this.filterObj.title == '')
      filter.push({ key: 'title', value: this.filterObj.title });
    if (this.filterObj.type)
      filter.push({ key: 'type', value: this.filterObj.type });

    this.dataSource.setFilter(filter);
  }

  /**
   * Export products
   */
  export() {
    this.dataSource.startLoader();
    this.productService.export().subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.dataSource.stopLoader();
      },
      (error) => this.dataSource.stopLoader()
    );
  }

  /**
   * Open file box
   */
  openFileBox() {
    this.importFile.nativeElement.click();
  }

  /**
   * Import products
   * @param event
   */
  import(event) {
    const formData = new FormData();
    formData.append('file', event.target.files[0]);
    this.productService.import(formData).subscribe((response: Message) => {
      this.helperService.successMsg(response.message);
    });
  }

  /**
   * Download import template
   */
  importTemplate() {
    this.dataSource.startLoader();
    this.productService.importTemplate().subscribe(
      (response: Message) => {
        window.open(response.message, 'blank');
        this.dataSource.stopLoader();
      },
      (error) => this.dataSource.stopLoader()
    );
  }
}
