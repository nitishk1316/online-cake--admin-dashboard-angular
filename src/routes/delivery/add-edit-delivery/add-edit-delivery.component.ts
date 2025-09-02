import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormGroup } from 'src/shared/util';
import { Delivery, DeliveryPayload, Message } from 'src/shared/classes';
import { DeliveryService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-add-edit-delivery',
  templateUrl: './add-edit-delivery.component.html',
  styleUrls: ['./add-edit-delivery.component.scss']
})
export class AddEditDeliveryComponent implements OnInit {
	public deliveryForm = new ReactiveFormGroup<DeliveryPayload>({
    firstName: new FormControl('', [Validators.required]),
		lastName: new FormControl('', [Validators.required]),
		email: new FormControl('', [Validators.email]),
		mobileNumber: new FormControl('', [Validators.required]),
		password: new FormControl('', [Validators.required, Validators.minLength(8)]),
	});
  public id: number;
  public edit: boolean = false;
  public loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private deliveryService: DeliveryService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.deliveryService.getById(this.id).subscribe((response: Delivery) => {
					this.edit = true;
					this.deliveryForm.patchValue(response);
					this.deliveryForm.controls.email.disable();
					this.deliveryForm.controls.mobileNumber.disable();
					this.deliveryForm.controls.password.disable();
					this.loading = false;
				}, (error) => {
					this.loading = false;
					this.helperService.goToPage('/delivery');
				});
      }
    });
  }

  /**
   * Add or update event
   */
  save(): void {
    if (this.id) {
      this.loading = true;
      this.deliveryService.update(this.id, this.deliveryForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/delivery');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    } else {
      this.loading = true;
      this.deliveryService.save(this.deliveryForm.value).subscribe(
        (response: Message) => {
          this.loading = false;
          this.helperService.successMsg(response.message);
          this.helperService.goToPage('/delivery');
        },
        (error) => {
          this.loading = false;
          this.helperService.errorMsg(error.message);
        }
      );
    }
  }
}
