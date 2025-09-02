import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { ActivatedRoute } from '@angular/router';
import { DeliveryService, ServerDataSource } from 'src/shared/services';

@Component({
  selector: 'vc-list-delivery-order',
  templateUrl: './list-delivery-order.component.html',
  styleUrls: ['./list-delivery-order.component.scss']
})
export class ListDeliveryOrderComponent implements OnInit, AfterViewInit {
	@ViewChild(MatPaginator) paginator: MatPaginator;

	dataSource: ServerDataSource;
	displayedColumns: string[] = ['_id', 'status', 'grandTotal', 'method', 'slot', 'actions'];
	public name: string = '';

  constructor(
		private route: ActivatedRoute,
		private deliveryService: DeliveryService,
	) {
		this.route.queryParams.subscribe(query => {
			this.name = query['name'];
		});
		this.route.params.subscribe(params => {
			const id = params['id'];
			if (id) this.dataSource = this.deliveryService.getAllOrder(id);
		});
	}

  ngOnInit() {
	}

	ngAfterViewInit(): void {
		this.dataSource.setPaginator(this.paginator);
		this.dataSource.loadData();
	}
}
