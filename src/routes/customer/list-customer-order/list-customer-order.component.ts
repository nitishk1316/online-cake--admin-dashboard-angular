import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { ActivatedRoute } from '@angular/router';
import { CustomerService, ServerDataSource } from 'src/shared/services';

@Component({
  selector: 'vc-list-customer-order',
  templateUrl: './list-customer-order.component.html',
  styleUrls: ['./list-customer-order.component.scss']
})
export class ListCustomerOrderComponent implements OnInit, AfterViewInit {
	@ViewChild(MatPaginator) paginator: MatPaginator;

	dataSource: ServerDataSource;
	displayedColumns: string[] = ['_id', 'status', 'grandTotal', 'method', 'slot', 'actions'];
	public name: string = '';

  constructor(
		private route: ActivatedRoute,
		private customerService: CustomerService,
	) {
		this.route.queryParams.subscribe(query => {
			this.name = query['name'];
		});
		this.route.params.subscribe(params => {
			const id = params['id'];
			if (id) this.dataSource = this.customerService.getAllOrder(id);
		});
	}

  ngOnInit() {
	}

	ngAfterViewInit(): void {
		this.dataSource.setPaginator(this.paginator);
		this.dataSource.loadData();
	}
}
