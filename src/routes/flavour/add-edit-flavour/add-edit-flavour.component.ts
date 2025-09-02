import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormGroup } from 'src/shared/util';
import { Flavour, FlavourPayload, ImageUpload, Message } from 'src/shared/classes';
import { FlavourService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-add-edit-flavour',
  templateUrl: './add-edit-flavour.component.html',
  styleUrls: ['./add-edit-flavour.component.scss'],
})
export class AddEditFlavourComponent implements OnInit {
  @ViewChild('file', { read: ElementRef }) file: ElementRef;

  public flavourForm = new ReactiveFormGroup<FlavourPayload>({
    title: new FormControl('', Validators.required),
    image: new FormControl('', Validators.required),
		popular: new FormControl(false, Validators.required),
  });
  public id: number;
  public edit = false;
  public image = false;
  public loading = false;

  constructor(
    private route: ActivatedRoute,
    private flavourService: FlavourService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.flavourService.getById(this.id).subscribe(
          (response: Flavour) => {
            this.edit = true;
            this.flavourForm.patchValue({
              title: response.title,
              image: response.image,
							popular: response.popular,
            });
            if (this.flavourForm.value.image) this.image = true;
            this.loading = false;
          },
          (error) => {
            this.loading = false;
            this.helperService.goToPage('/flavours');
          }
        );
      }
    });
  }

  /**
   * Open file uploader
   */
  openFile() {
    this.file.nativeElement.click();
  }

  /**
   * Upload image
   * @params event
   */
  public uploadImage(event) {
    if (event.target.files) {
      const formData = event.target.files;
      this.loading = true;
      this.flavourService.uploadImage(formData).subscribe(
        (response: ImageUpload[]) => {
          this.image = true;
          this.flavourForm.patchValue({
            image :response[0].url
          });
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
      this.flavourService.update(this.id, this.flavourForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/flavours');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.flavourService.save(this.flavourForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/flavours');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }
}
