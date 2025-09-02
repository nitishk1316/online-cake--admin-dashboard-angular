import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AccessToken, EmailMobilePayload, LoginPayload, Message, OTPVerifyPayload, ResetPasswordPayload } from 'src/shared/classes';
import { ApiService } from '../api/api.service';

@Injectable()
export class AuthService {
	/**
	 * Auth Service
	 * @params router
	 * @params apiService
	 */
	constructor(
		private router: Router,
		private apiService: ApiService,
	) {
	}

	/**
   * Login
   * @params payload -- login payload
	 * @return AccessToken
	 */
	public login(payload: LoginPayload): Observable<AccessToken> {
		return this.apiService.save('/login', payload);
	}

	/**
	 * Forgot password
	 * @params payload
	 * @return ForgotSuccess
	 */
	forgotPassword(payload: EmailMobilePayload): Observable<Message> {
		return this.apiService.save(`/forgot-password`, payload);
	}

	/**
	 * Reset password
	 * @params payload
	 * @return ForgotSuccess
	 */
	resetPassword(payload: ResetPasswordPayload): Observable<Message> {
		return this.apiService.save(`/reset-password`, payload);
	}

	/**
	 * Verify OTP
	 * @param payload
	 * @return VerifySuccess
	 */
	 verifyOTP(payload: OTPVerifyPayload): Observable<AccessToken> {
		return this.apiService.save(`/verify`, payload);
	}
}