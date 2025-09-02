import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { Message, Notifications } from 'src/shared/classes';
import { VcConfirmDialogComponent } from 'src/shared/components';
import { ServerDataSource, NotificationService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  dataSource: ServerDataSource;
  displayedColumns: string[] = [
    'message',
    'createdAt',
    'notifyType',
    'actions',
  ];

  constructor(
    private notificationService: NotificationService,
    private helperService: HelperService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.dataSource = this.notificationService.getAll();
  }

  onDelete(notification: Notifications) {
    const dialogRef = this.dialog.open(VcConfirmDialogComponent);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dataSource.startLoader();
        this.notificationService.delete(notification._id).subscribe(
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
   * Mark as a read
   * @param id
   */
  markRead(id: string): void {
    this.dataSource.startLoader();
    this.notificationService.markRead(id).subscribe(
      (response: Message) => {
        this.notificationService.emitEvent();
        this.dataSource.stopLoader();
      },
      (error) => {
        this.helperService.errorMsg(error.message);
        this.dataSource.stopLoader();
      }
    );
  }

  /**
   * Mark as all read
   */
  markAllRead() {
    this.dataSource.startLoader();
    this.notificationService.markAllRead().subscribe(
      (response: Message) => {
        this.notificationService.emitEvent();
        this.helperService.successMsg(response.message);
        this.dataSource.stopLoader();
      },
      (error) => {
        this.helperService.errorMsg(error.message);
        this.dataSource.stopLoader();
      }
    );
  }
}
