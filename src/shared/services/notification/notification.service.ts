import { EventEmitter, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Message, NotificationUnread } from 'src/shared/classes';
import { ApiService } from '../api/api.service';
import { ServerDataSource } from '../api/api.source';
const notifyEvent: EventEmitter<number> = new EventEmitter();

@Injectable({
  	providedIn: 'root',
})
export class NotificationService {
  /**
   * Notification Service
	 * @params apiService
  */
  	constructor(
		private apiService: ApiService,
	) {
	}

	/**
   * Get all notifications
	 * @return ServerDataSource - notification list as ServerDataSource
   */
	getAll(): ServerDataSource {
		return this.apiService.getAllConfig('/admin/notifications');
  	}

	/**
   * Mark read notification
   * @params id - notification id
   * @return Message - success message
   */
	markRead(id: string): Observable<Message> {
		return this.apiService.update(`/admin/notifications/${id}/read`, { });
  }

	/**
   * Mark all as read notification
   * @return Message - success message
   */
	markAllRead(): Observable<Message> {
		return this.apiService.update(`/admin/notifications/all-read`, { });
	}

	/**
   * Delete a notification
   * @params id - notification id
	 * @return Message - success message
   */
	delete(id: string): Observable<Message> {
		return this.apiService.delete(`/admin/notifications/${id}`);
	}

	/**
   * Count unread notification
   * @return NotificationUnread - count of unread
   */
	countUnread(): Observable<NotificationUnread> {
		return this.apiService.get(`/admin/notifications/unread`);
	}

	/**
   * Emit event for count
   */
	emitEvent(): void {
		notifyEvent.emit(Math.random());
	}

	/**
   * Get event for count
   */
	getEvent() {
		return notifyEvent;
	}
}
