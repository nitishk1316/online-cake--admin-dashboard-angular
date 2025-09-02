import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { OutOfStockService, ServerDataSource } from 'src/shared/services';

@Component({
  selector: 'vc-out-of-stock',
  templateUrl: './out-of-stock.component.html',
  styleUrls: ['./out-of-stock.component.scss']
})
export class OutOfStockComponent implements OnInit, AfterViewInit {
	@ViewChild(MatPaginator) paginator: MatPaginator;

	dataSource: ServerDataSource;
	displayedColumns: string[] = ['_id', 'title', 'capacity', 'actions'];

  constructor(
		private ofsService: OutOfStockService,
	) {
	}

	ngOnInit() {
		this.dataSource = this.ofsService.getAll();
	}

	ngAfterViewInit(): void {
		this.dataSource.setPaginator(this.paginator);
		this.dataSource.loadData();
	}
}
