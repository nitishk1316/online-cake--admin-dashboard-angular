import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventService {
	private notificationCount = new BehaviorSubject<number>(0);
	private notifyEvent = new BehaviorSubject<boolean>(false);
	public notifyEvent$ = this.notifyEvent.asObservable();

	constructor() { }

	/**
	 * Set notification count
	 */
	set unread(value: number) {
		this.notificationCount.next(value);
	}

	/**
	 * Get notification count
	 */
	get unread(): number {
		return this.notificationCount.getValue();
	}

	/**
	 * Set notify event
	 */
	setNotifyEvent(value) {
		this.notifyEvent.next(value);
	}
}
