import { Component, AfterViewInit, OnInit } from '@angular/core';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { Message } from 'src/shared/classes';
import { ServerDataSource, PageService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-list-page',
  templateUrl: './list-page.component.html',
  styleUrls: ['./list-page.component.scss'],
})
export class ListPageComponent implements OnInit, AfterViewInit {
  dataSource: ServerDataSource;
  displayedColumns: string[] = ['title', 'active', 'url', 'actions'];

  constructor(
    private pageService: PageService,
    private helperService: HelperService
  ) {}

  ngOnInit() {
    this.dataSource = this.pageService.getAll();
  }

  ngAfterViewInit(): void {
    this.dataSource.loadData();
  }

  /**
   * Update status
   * @param id
   * @param value
   */
  updateStatus(id: string, e: MatSlideToggleChange): void {
    this.dataSource.startLoader();
    this.pageService.updateStatus(id, e.checked).subscribe(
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
}
