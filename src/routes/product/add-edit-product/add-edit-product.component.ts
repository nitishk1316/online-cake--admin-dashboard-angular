import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { FlavourDropdown, TypeDropdown, ImageUpload, OccasionDropdown, Message, ProductDetail, ProductPayload } from 'src/shared/classes';
import { TypeService, ProductService, HelperService, FlavourService, OccasionService } from 'src/shared/services';

@Component({
  selector: 'vc-add-edit-product',
  templateUrl: './add-edit-product.component.html',
  styleUrls: ['./add-edit-product.component.scss'],
})
export class AddEditProductComponent implements OnInit {
  @ViewChild('files', { read: ElementRef }) files: ElementRef;
  public Editor = ClassicEditor;
  public product: ProductPayload = {
    title: '',
    desc: '',
    images: [],
    thumbnail: '',
    type: null,
  	variants: [
			{
				sku: '',
				capacity: '',
				originalPrice: 0,
				sellingPrice: 0,
				stock: 0,
			}
		],
  };
  public id: number;
  public edit: boolean = false;
  public image: boolean = false;
  public loading: boolean = false;
  public typeList: TypeDropdown[] = [];
	public flavourList: FlavourDropdown[] = [];
	public occasionList: OccasionDropdown[] = [];

  constructor(
    private route: ActivatedRoute,
    private typeService: TypeService,
	  private productService: ProductService,
    private helperService: HelperService,
		private flavourService: FlavourService,
		private occasionService: OccasionService,
  ) {}

  ngOnInit(): void {
		this.flavourService.getList().subscribe((response: FlavourDropdown[]) => {
			this.flavourList = response;
		});
		this.occasionService.getList().subscribe((response: OccasionDropdown[]) => {
			this.occasionList = response;
		});
    this.typeService.getList()
      .subscribe((response: TypeDropdown[]) => {
        this.typeList = response;
        this.route.params.subscribe((params) => {
          this.id = params['id'];
          if (this.id) {
            this.loading = true;
            this.productService.getById(this.id).subscribe((response: ProductDetail) => {
							this.edit = true;
							this.product = response;
							if (this.product.images.length > 0) this.image = true;
							this.loading = false;
						}, (error) => {
							this.loading = false;
							this.helperService.goToPage('/products');
						});
          }
        });
      });
  }

  /**
   * Upload images
   * @param event
   */
  public uploadImage(event) {
    if (event.target.files) {
      const formData = event.target.files;
      this.loading = true;
      this.productService.uploadImage(formData).subscribe(
        (response: ImageUpload[]) => {
          this.image = true;
          response.forEach((image: ImageUpload) => {
            this.product.images.push(image.url);
          });
          if (!this.product.thumbnail)
            this.product.thumbnail = this.product.images[0];
          this.loading = false;
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }

  openFile() {
    this.files.nativeElement.click();
  }

  /**
   * Set Thumbnail
   * @param imageurl
   */
  updateThumbnail(imageurl: string) {
    this.product.thumbnail = imageurl;
  }

  /**
   * Add or update event
   */
  save(): void {
    if (this.id) {
      this.loading = true;
      this.productService.update(this.id, this.product).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/products');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.productService.save(this.product).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/products');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }

  /**
   * Remove image
   * @param index
   */
  removeImage(index: number) {
    if (this.product.images.length === 1) return false;
    this.product.images.splice(index, 1);
  }

  /**
	 * Add variant
	 * @param index
	 */
	 addVariant(index: number) {
		const l = this.product.variants.length;
		this.product.variants.splice(l, 0, {
			sku: '',
			capacity: '',
			originalPrice: 0,
			sellingPrice: 0,
			stock: 0,
		});
	}

	/**
	 * Remove variant
	 * @param index
	 */
	removeVariant(index: number) {
		if (this.product.variants.length === 1) return false;
		this.product.variants.splice(index, 1);
	}
}
