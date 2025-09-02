import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatDrawer } from '@angular/material/sidenav';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MenuService, ProfileService } from 'src/shared/services';
import { MENU_ITEMS } from './menu';

@Component({
  selector: 'vc-layout',
  templateUrl: './vc-layout.component.html',
  styleUrls: ['./vc-layout.component.scss']
})
export class VcLayoutComponent implements OnInit, AfterViewInit {
	@ViewChild(MatDrawer) drawer: MatDrawer;

	items = MENU_ITEMS;
	events: string[] = [];
	matches: boolean = true;

	constructor(
		public menuService: MenuService,
		public profileService: ProfileService,
		private observer: BreakpointObserver
	) {

	}

  ngOnInit(): void {
		this.menuService.events$.subscribe(event => {
			if (event == 'toggle')
				this.drawer.toggle();
		});

  }

	ngAfterViewInit(): void {
    this.observer.observe('(max-width: 599px)').subscribe((result) => {
			this.matches = result.matches;
			if (!this.matches) this.drawer.open();
		});
  }
}
