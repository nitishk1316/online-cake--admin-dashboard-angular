import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmailMobilePayload, OTPVerifyPayload, Message, AccessToken } from 'src/shared/classes';
import { AuthService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {
	public forgotObj: EmailMobilePayload = {
		emailOrMobile: '',
	};
  public verifyObjForm = new ReactiveFormGroup<OTPVerifyPayload>({
    isForgot: new FormControl(true),
    emailOrMobile: new FormControl('', [Validators.required]),
    otp: new FormControl('', [Validators.required]),
  });
	public loading: boolean = false;
	public emailSentMsg: string = null;
	public errorMessage: string = '';

	constructor(
		private router: Router,
		private authService: AuthService
	) { }

  ngOnInit(): void {
	}

	/**
	 * Request password
	 */
	forgotPassword() {
		this.loading = true;
		this.forgotObj.emailOrMobile = this.verifyObjForm.value.emailOrMobile;
		this.authService.forgotPassword(this.forgotObj).subscribe((response: Message) => {
			this.emailSentMsg = response.message;
			this.loading = false;
			this.errorMessage = '';
		}, (error: Message) => {
			this.errorMessage = error.message;
			this.loading = false;
		});
	}

	/**
	 * Verify OTP
	 */
	verify() {
		this.loading = true;
		this.authService.verifyOTP(this.verifyObjForm.value).subscribe((response: AccessToken) => {
			this.router.navigate(['/reset-password'], { queryParams: { token: response.verificationToken }})
			this.loading = false;
			this.errorMessage = '';
		}, (error: Message) => {
			this.errorMessage = error.message;
			this.loading = false;
		});
	}
}
