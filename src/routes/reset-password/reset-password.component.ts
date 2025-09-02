import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Message, ResetPasswordPayload } from 'src/shared/classes';
import { AuthService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnInit {
  // public passwordObj: ResetPasswordPayload = {
  // 	newPassword: '',
  // 	confirmPassword: '',
  // 	verificationToken: null
  // };
  public passwordObjForm = new ReactiveFormGroup<ResetPasswordPayload>({
    newPassword: new FormControl('', [Validators.required]),
    confirmPassword: new FormControl('', [Validators.required]),
    verificationToken: new FormControl(null),
  });
  public loading: boolean = false;
  public isPasswordSame: boolean = false;
  public errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private helperService: HelperService,
    private router: ActivatedRoute
  ) {
    this.router.queryParams.subscribe((params) => {
      if (params['token'])
        this.passwordObjForm.value.verificationToken = params['token'];
      else this.helperService.goToPage('/forgot-password');
    });
  }

  ngOnInit(): void {}

  /**
   * Update password
   */
  updatePassword() {
    this.loading = true;
    this.authService.resetPassword(this.passwordObjForm.value).subscribe(
      (response: Message) => {
        this.errorMessage = '';
        this.helperService.successMsg(response.message);
        this.loading = false;
        this.helperService.goToPage('/login');
      },
      (error: Message) => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    );
  }

  /**
   * Validate new and confirm password
   */
  validatePassword() {
    this.isPasswordSame =
      this.passwordObjForm.value.confirmPassword ===
      this.passwordObjForm.value.newPassword;
  }
}
