import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormGroup } from 'src/shared/util';
import { Occasion, OccasionPayload, ImageUpload, Message } from 'src/shared/classes';
import { OccasionService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-add-edit-occasion',
  templateUrl: './add-edit-occasion.component.html',
  styleUrls: ['./add-edit-occasion.component.scss'],
})
export class AddEditOccasionComponent implements OnInit {
  @ViewChild('file', { read: ElementRef }) file: ElementRef;

  public occasionForm = new ReactiveFormGroup<OccasionPayload>({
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
    private occasionService: OccasionService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.occasionService.getById(this.id).subscribe(
          (response: Occasion) => {
            this.edit = true;
            this.occasionForm.patchValue({
              title: response.title,
              image: response.image,
							popular: response.popular,
            });
            if (this.occasionForm.value.image) this.image = true;
            this.loading = false;
          },
          (error) => {
            this.loading = false;
            this.helperService.goToPage('/occasions');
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
      this.occasionService.uploadImage(formData).subscribe(
        (response: ImageUpload[]) => {
          this.image = true;
          this.occasionForm.patchValue({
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
      this.occasionService.update(this.id, this.occasionForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/occasions');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.occasionService.save(this.occasionForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/occasions');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }
}
