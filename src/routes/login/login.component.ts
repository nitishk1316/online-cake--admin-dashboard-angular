import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AccessToken, LoginPayload, Message, User } from 'src/shared/classes';
import { AuthService, ProfileService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
	/** DEMO - Remove from release  */
	// public loginObj: LoginPayload = {
	// 	emailOrMobile: 'admin@aarivo.com',
	// 	password: "12345678"
  // };
  public loginObjForm = new ReactiveFormGroup<LoginPayload>({
    emailOrMobile: new FormControl('admin@aarivo.com', [Validators.required]),
    password: new FormControl("12345678", [Validators.required]),
  });
	/** END DEMO */

	/** DEMO - For release uncomment this */
	// public loginObj: LoginPayload = {
	// 	emailOrMobile: '',
	// 	password: ""
	// };
	/** TILL HERE DEMO */
	public loading: boolean = false;
	public errorMessage: string = '';

	/**
	 * constructor
	 * @param authService
	 * @param profileService
	 */
	constructor(
		private authService: AuthService,
		private profileService: ProfileService,
		private router: Router,
	) {
	}

	ngOnInit(): void {
	}

	/**
	 * Login
	 */
	login() {
		this.loading = true;
		this.authService.login(this.loginObjForm.value).subscribe((response: AccessToken) => {
			this.errorMessage = '';
			this.profileService.token = response.token;

			this.profileService.getMyInfo().subscribe((response: User) => {
				this.profileService.user = response;
				this.loading = false;
				this.errorMessage = '';
				this.router.navigate(['/']);
			}, (error: Message) =>  {
				this.errorMessage = error.message;
				this.loading = false;
			});

		}, (error: Message) =>  {
			this.errorMessage = error.message;
			this.loading = false;
		});
	}
}
