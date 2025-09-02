import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, from, Observable } from 'rxjs';
import { ChangeEmailPayload, ChangeMobilePayload, ChangePasswordPayload, Message, ProfileUpdatePayload, UpdateEmailPayload, UpdateMobilePayload, User } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { StorageService, STORAGE_KEYS } from '../storage/storage.service';

@Injectable({
  	providedIn: 'root'
})
export class ProfileService {
	private isAuthenticated = new BehaviorSubject<boolean>(false);
	private _token: string;
	private _user: User;

	/**
	 * Profile Service
	 * @params router
	 * @params apiService
	 * @params storageService
	 */
	constructor(
		private router: Router,
		private apiService: ApiService,
		private storageService: StorageService,
	) {
		this.user = this.storageService.getJson(STORAGE_KEYS.USER);
		this.token = this.storageService.getString(STORAGE_KEYS.TOKEN);
	}

	/**
	 * Get token from localStorage
	 * @return token
	 */
	get token(): string {
		return this._token;
	}

	/**
   * Set token in localStorage
   * @params token -- token fetched after login
	 */
	set token(token:  string) {
		if (token) {
			this._token = token;
			this.storageService.setString(STORAGE_KEYS.TOKEN, token);
			this.authenticated = true;
		}
	}

	/**
	 * Set authenticated
	 */
	set authenticated(value) {
		this.isAuthenticated.next(value);
	}

	/**
	 * Get authenticated
	 */
	get authenticated() {
		return this.isAuthenticated.getValue();
	}

	/**
	 * Set user
	 */
	set user(user: User) {
		if (user) {
			this._user = user;
			this.storageService.setJson(STORAGE_KEYS.USER, user);
		}
	}

	/**
	 * Get user
	 */
	get user(): User {
		return this._user;
	}

	/**
	 * Get My Profile
	 */
	public getMyInfo(): Observable<User> {
		return this.apiService.get('/profile/me');
	}

	/**
   * Update my profile
   * @params payload
	 * @return Message - success message
   */
	update(payload: ProfileUpdatePayload): Observable<Message> {
		return this.apiService.update(`/profile/me`, payload);
	}

	/**
	 * Change email
	 * @params payload
	 * @return Message - success message
	 */
	changeEmail(payload: ChangeEmailPayload): Observable<Message> {
		return this.apiService.update(`/profile/change-email`, payload);
	}

	/**
	 * Update email
	 * @params payload
	 * @return Message - success message
	 */
	updateEmail(payload: UpdateEmailPayload): Observable<Message> {
		return this.apiService.update(`/profile/update-email`, payload);
	}

	/**
	 * Change mobile number
	 * @params payload
	 * @return Message - success message
	 */
	changeMobile(payload: ChangeMobilePayload): Observable<Message> {
		return this.apiService.update(`/profile/change-mobile`, payload);
	}

	/**
	 * Update mobile number
	 * @params payload
	 * @return Message - success message
	 */
	updateMobile(payload: UpdateMobilePayload): Observable<Message> {
		return this.apiService.update(`/profile/update-mobile`, payload);
	}

	/**
	 * Update password
	 * @params payload
	 * @return Message - success message
	 */
	updatePassword(payload: ChangePasswordPayload): Observable<Message> {
		return this.apiService.update(`/profile/change-password`, payload);
	}

	/**
	 * Logout User
	 */
	logout() {
		this.token = null;
		this.user = null;
		this.authenticated = false;
		this.storageService.remove(STORAGE_KEYS.TOKEN);
		this.storageService.remove(STORAGE_KEYS.USER);
		this.router.navigate(['/login']);
	}
}
