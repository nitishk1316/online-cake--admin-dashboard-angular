import { Injectable } from "@angular/core";
import { Socket } from 'ngx-socket-io';
import { NotificationPayload, NotificationType } from "src/shared/classes";
import { HelperService } from "../helper/helper.service";
import { LocaleService } from "../locale/locale.service";
import { EventService } from "./event.service";

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  constructor(
		private socket: Socket,
		private localeService: LocaleService,
		private eventService: EventService,
		private helperService: HelperService
	) { }

	connectAdmin() {
		this.eventService.setNotifyEvent(true);

		this.socket.fromEvent('admin_notify').subscribe((response: NotificationPayload) => {
			let title: string;
			let message: string;

			if (response.notifyType === NotificationType.EXPORT) {
				message = this.localeService.getTranslation("MSG_EXPORT_FILE_READY");
				window.open(response.url, 'blank');
			}
			else if (response.notifyType === NotificationType.IMPORT) {
				message = this.localeService.getTranslation("MSG_IMPORT_SUCCESS");
			}
			else if (response.notifyType === NotificationType.ORDER_PLACED) {
				message = this.localeService.getTranslation("MSG_ORDER_PLACED", { orderId: response.orderId });
			}
			else if (response.notifyType === NotificationType.ORDER_CANCELLED) {
				message = this.localeService.getTranslation("MSG_ORDER_CANCELLED", { orderId: response.orderId });
			}

			if (Notification.permission === 'granted') {
				new Notification(title, {
					body: message,
					icon: 'assets/logo.png',
					data: response,
					requireInteraction: false,
					silent: false,
				})
			}
			this.helperService.successMsg(message);
			this.eventService.setNotifyEvent(true);
		});
	}
}
