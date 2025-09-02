import { Component } from '@angular/core';
import { NotificationUnread } from 'src/shared/classes';
import { EventService, NotificationService, SocketService } from 'src/shared/services';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
	/**
	 * constructor
	 * @param socketService
	 * @param eventService
	 * @param notificationService
	 */
	 constructor(
		private socketService: SocketService,
		private eventService: EventService,
		private notificationService: NotificationService,
	) {
		this.eventService.notifyEvent$.subscribe((response: boolean) => {
			this.notificationService.countUnread().subscribe((response: NotificationUnread) => {
				this.eventService.unread = response.count;
			});
		});
		this.socketService.connectAdmin();
		Notification.requestPermission().then(permission => {});
	}
}
