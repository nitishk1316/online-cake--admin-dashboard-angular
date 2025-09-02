import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ProfileUpdatePayload, UpdateEmailPayload, UpdateMobilePayload, ChangePasswordPayload, User, Message } from 'src/shared/classes';
import { ProfileService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  public profileObjForm = new ReactiveFormGroup<ProfileUpdatePayload>({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
  });
  public emailObjForm = new ReactiveFormGroup<UpdateEmailPayload>({
    email: new FormControl('', [Validators.required]),
    otp: new FormControl(''),
  });
  public mobileObjForm = new ReactiveFormGroup<UpdateMobilePayload>({
    mobileNumber: new FormControl('', [Validators.required]),
    otp: new FormControl(''),
  });
  public passwordObjForm = new ReactiveFormGroup<ChangePasswordPayload>({
    currentPassword: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [Validators.required]),
    confirmPassword: new FormControl('', [Validators.required]),
  });
  public isPasswordSame: boolean = false;
  public loading: boolean = false;
  public emailSentMsg: string = null;
  public mobileSentMsg: string = null;

  constructor(
    private profileService: ProfileService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.getMyProfile();
  }

  /**
   * Get MyProfile
   */
  getMyProfile() {
    this.profileService.getMyInfo().subscribe((response: User) => {
      //this.profileObj = response;
      this.profileObjForm.patchValue({
        firstName: response.firstName,
        lastName: response.lastName,
      });
      // this.emailObj.email = response.email;
      this.emailObjForm.patchValue({
        email: response.email,
      });
      // this.mobileObj.mobileNumber = response.mobileNumber;
      this.mobileObjForm.patchValue({
        mobileNumber: response.mobileNumber,
      });
    });
  }

  /**
   * Update profile
   */
  updateProfile() {
    this.loading = true;
    this.profileService.update(this.profileObjForm.value).subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.loading = false;
        this.getMyProfile();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Change email and get OTP
   */
  changeEmail() {
    this.loading = true;
    this.profileService.changeEmail(this.emailObjForm.value).subscribe(
      (response: Message) => {
        this.emailSentMsg = response.message;
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update email
   */
  updateEmail() {
    this.loading = true;
    this.profileService.updateEmail(this.emailObjForm.value).subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.loading = false;
        this.getMyProfile();
        this.emailSentMsg = null;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Change mobile and get OTP
   */
  changeMobile() {
    this.loading = true;
    this.profileService.changeMobile(this.mobileObjForm.value).subscribe(
      (response: Message) => {
        this.mobileSentMsg = response.message;
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update mobile
   */
  updateMobile() {
    this.loading = true;
    this.profileService.updateMobile(this.mobileObjForm.value).subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.loading = false;
        this.getMyProfile();
        this.mobileSentMsg = null;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update password
   */
  updatePassword() {
    this.loading = true;
    this.profileService.updatePassword(this.passwordObjForm.value).subscribe(
      (response: Message) => {
        this.helperService.successMsg(response.message);
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Validate new and confirm password as same
   */
  validatePassword() {
    this.isPasswordSame =
      this.passwordObjForm.value.confirmPassword ===
      this.passwordObjForm.value.newPassword;
  }
}
