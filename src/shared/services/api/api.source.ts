import { CollectionViewer, DataSource } from "@angular/cdk/collections";
import { HttpClient, HttpParams } from "@angular/common/http";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { BehaviorSubject, Observable, of } from "rxjs";
import { catchError, finalize, tap } from "rxjs/operators";
import { TableFilter } from "src/shared/classes";

export class ServerDataSource implements DataSource<any> {
	private dataSubject = new BehaviorSubject<any[]>([]);
	private loadingSubject = new BehaviorSubject<boolean>(false);
	private total = new BehaviorSubject<number>(0);

	public loading$ = this.loadingSubject.asObservable();
	public total$ = this.total.asObservable();

	private sort: MatSort;
	private paginator: MatPaginator;
	private page = 0;
	private limit = 20;
	private sortActive = '';
	private sortDirection = '';
	private filters: TableFilter[] = [];

	constructor(
		private http: HttpClient,
		private conf: {} = {}
	) {
	}


	connect(collectionViewer: CollectionViewer): Observable<any[]> {
		return this.dataSubject.asObservable();
	}

	disconnect(collectionViewer: CollectionViewer): void {
		this.dataSubject.complete();
		this.loadingSubject.complete();
	}


	loadData() {
		this.getData();
	}

	setPaginator(paginator: MatPaginator) {
		this.paginator = paginator;
		this.paginator.page.pipe(tap(() => this.getData())).subscribe();
	}

	setFilter(filters: TableFilter[]) {
		this.filters = filters;
		if(this.filters.length > 0)
			this.getData();
	}

	setSort(sort: MatSort) {
		this.sort = sort;
		this.sort.sortChange.subscribe((a) => {
			if (this.paginator.page) this.paginator.pageIndex = 0;
			this.sortDirection = this.sort.direction;
			this.sortActive = this.sort.active;
			this.getData();
		});
	}

	getData() {
		this.loadingSubject.next(true);
		let httpParams = new HttpParams();
		if (this.paginator) {
				this.page = this.paginator.pageIndex + 1;
				this.limit = this.paginator.pageSize;
		}

		httpParams = httpParams.set('page', this.page.toString());
		httpParams = httpParams.set('limit', this.limit.toString());
		if (this.sortDirection) {
			httpParams = httpParams.set('sortBy', this.sortActive);
			httpParams = httpParams.set('orderBy', this.sortDirection);
		}

		this.filters.forEach((l: TableFilter) => {
			httpParams = httpParams.set(l.key, l.value);
		});

		this.http.get(this.conf['endPoint'], { params: httpParams }).pipe(
				catchError(() => of([])),
				finalize(() => {
					this.loadingSubject.next(false)
				})
		)
		.subscribe(response => {
			this.total.next(response['total']);
			this.dataSubject.next(response['data']);
		});
	}

	startLoader() {
		this.loadingSubject.next(true);
	}

	stopLoader() {
		this.loadingSubject.next(false);
	}
}