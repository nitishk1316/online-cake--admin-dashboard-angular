import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Banner, BannerPayload, TypeDropdown, ImageUpload, Message, TitleValue } from 'src/shared/classes';
import { BannerService, TypeService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
	selector: 'vc-add-edit-banner',
	templateUrl: './add-edit-banner.component.html',
	styleUrls: ['./add-edit-banner.component.scss'],
})
export class AddEditBannerComponent implements OnInit {
	@ViewChild('file', { read: ElementRef }) file: ElementRef;
	public bannerForm = new ReactiveFormGroup<BannerPayload>({
		title: new FormControl('', [Validators.required]),
		image: new FormControl('', [Validators.required]),
		bannerType: new FormControl(null, [Validators.required]),
		type: new FormControl(null),
		link: new FormControl(null),
	});
	public bannerTypes: TitleValue[] = [];
	public typeList: TypeDropdown[];
	public id: number;
	public edit = false;
	public image = false;
	public loading = false;

	constructor(
		private route: ActivatedRoute,
		private typeService: TypeService,
		private bannerService: BannerService,
		private helperService: HelperService
	) {}

	ngOnInit(): void {
		this.typeService
			.getList()
			.subscribe((response: TypeDropdown[]) => {
				this.typeList = response;
			});
		this.bannerTypes = this.bannerService.getBannerTypeList();
		this.route.params.subscribe((params) => {
			this.id = params.id;
			if (this.id) {
				this.loading = true;
				this.bannerService.getById(this.id).subscribe(
					(response: Banner) => {
						this.edit = true;
						this.bannerForm.patchValue({
							title: response.title,
							image: response.image,
							bannerType: response.bannerType,
							type: response.type,
							link: response.link,
						});
						if (this.bannerForm.value.image) { this.image = true; }
						this.loading = false;
					},
					(error) => {
						this.loading = false;
						this.helperService.goToPage('/banners');
					}
				);
			}
		});
	}

	openFile(): void {
		this.file.nativeElement.click();
	}

	/**
	 * Upload image
	 * @params event
	 */
	public uploadImage(event): void {
		if (event.target.files) {
			const formData = event.target.files;
			this.loading = true;
			this.bannerService.uploadImage(formData).subscribe(
				(response: ImageUpload[]) => {
					this.image = true;
					this.bannerForm.patchValue({ image: response[0].url });
					this.loading = false;
				},
				(error) => {
					this.loading = false;
					this.helperService.errorMsg(error.message);
				}
			);
		}
	}

	/**
	 * Add or update event
	 */
	save(): void {
		if (this.id) {
			this.loading = true;
			this.bannerService.update(this.id, this.bannerForm.value).subscribe(
				(response: Message) => {
					this.loading = false;
					this.helperService.successMsg(response.message);
					this.helperService.goToPage('/banners');
				},
				(error) => {
					this.loading = false;
					this.helperService.errorMsg(error.message);
				}
			);
		} else {
			this.loading = true;
			this.bannerService.save(this.bannerForm.value).subscribe(
				(response: Message) => {
					this.loading = false;
					this.helperService.successMsg(response.message);
					this.helperService.goToPage('/banners');
				},
				(error) => {
					this.loading = false;
					this.helperService.errorMsg(error.message);
				}
			);
		}
	}
}
