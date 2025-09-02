import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormGroup } from 'src/shared/util';
import { Type, TypePayload, ImageUpload, Message } from 'src/shared/classes';
import { TypeService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-add-edit-type',
  templateUrl: './add-edit-type.component.html',
  styleUrls: ['./add-edit-type.component.scss'],
})
export class AddEditTypeComponent implements OnInit {
  @ViewChild('file', { read: ElementRef }) file: ElementRef;

  public typeForm = new ReactiveFormGroup<TypePayload>({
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
    private typeService: TypeService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.typeService.getById(this.id).subscribe(
          (response: Type) => {
            this.edit = true;
            this.typeForm.patchValue({
              title: response.title,
              image: response.image,
							popular: response.popular,
            });
            if (this.typeForm.value.image) this.image = true;
            this.loading = false;
          },
          (error) => {
            this.loading = false;
            this.helperService.goToPage('/types');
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
      this.typeService.uploadImage(formData).subscribe(
        (response: ImageUpload[]) => {
          this.image = true;
          this.typeForm.patchValue({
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
      this.typeService.update(this.id, this.typeForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/types');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.typeService.save(this.typeForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/types');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }
}
