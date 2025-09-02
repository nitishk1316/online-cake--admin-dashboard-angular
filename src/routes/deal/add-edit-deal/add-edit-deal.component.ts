import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TypeDropdown, Deal, DealPayload, ImageUpload, Message, TitleValue } from 'src/shared/classes';
import { TypeService, DealService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-add-edit-deal',
  templateUrl: './add-edit-deal.component.html',
  styleUrls: ['./add-edit-deal.component.scss'],
})
export class AddEditDealComponent implements OnInit {
  @ViewChild('file', { read: ElementRef }) file: ElementRef;
  public dealForm = new ReactiveFormGroup<DealPayload>({
    title: new FormControl('', [Validators.required]),
    image: new FormControl('', [Validators.required]),
    dealType: new FormControl(null, [Validators.required]),
    type: new FormControl(null, [Validators.required]),
    value: new FormControl(null, [Validators.required]),
  });
  public dealTypes: TitleValue[] = [];
  public typeList: TypeDropdown[];
  public id: number;
  public edit: boolean = false;
  public image: boolean = false;
  public loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private typeService: TypeService,
    private dealService: DealService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.typeService.getList()
      .subscribe((response: TypeDropdown[]) => {
        this.typeList = response;
      });
    this.dealTypes = this.dealService.getDealTypeList();
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.dealService.getById(this.id).subscribe(
          (response: Deal) => {
            this.edit = true;
            this.dealForm.patchValue({
              title: response.title,
              image: response.image,
              dealType: response.dealType,
              type: response.type,
              value: response.value,
            });
            if (this.dealForm.value.image) this.image = true;
            this.loading = false;
          },
          (error) => {
            this.loading = false;
            this.helperService.goToPage('/deals');
          }
        );
      }
    });
  }

  openFile() {
    this.file.nativeElement.click();
  }

  /**
   * Upload image
   * @param event
   */
  public uploadImage(event) {
    if (event.target.files) {
      const formData = event.target.files;
      this.loading = true;
      this.dealService.uploadImage(formData).subscribe(
        (response: ImageUpload[]) => {
          this.image = true;
          this.dealForm.patchValue({ image: response[0].url });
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
      this.dealService.update(this.id, this.dealForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/deals');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.dealService.save(this.dealForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/deals');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }
}
