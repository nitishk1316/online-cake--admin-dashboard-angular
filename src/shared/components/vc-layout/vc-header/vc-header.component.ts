import { Component, OnInit } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import {
	EventService,
	LocaleService,
	MenuService,
	ProfileService,
	StorageService,
	STORAGE_KEYS
} from 'src/shared/services';

@Component({
  selector: 'vc-header',
  templateUrl: './vc-header.component.html',
  styleUrls: ['./vc-header.component.scss']
})
export class VcHeaderComponent implements OnInit {
	public languageList = [
		{
			code: 'en',
			title: 'English'
		},
		{
			code: 'es',
			title: 'Spanish'
		}
	];
	public selectedLanguage: string;

  constructor(
		public menuService: MenuService,
		public profileService: ProfileService,
		public eventService: EventService,
		public localeService: LocaleService,
		public storageService: StorageService,
  ) { }

  ngOnInit(): void {
		this.selectedLanguage = this.storageService.getString(STORAGE_KEYS.DEFAULT_LANGUAGE);
	}

	/**
	 * Toggle nal list
	 */
  toggle() {
		this.menuService.event('toggle');
	}

	/**
	 * Logout
	 */
	logout() {
		this.profileService.logout();
	}

	/**
	 * Change Language
	 * @params e
	 */
	changeLanguage(e: MatSelectChange) {
		this.selectedLanguage = e.value;
		this.localeService.setLanguage(e.value);
	}
}
