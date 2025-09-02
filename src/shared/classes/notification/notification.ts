/**
 * Notification Type
 */
export enum NotificationType {
	ORDER_PLACED = 'ORDER_PLACED',
	ORDER_CANCELLED = 'ORDER_CANCELLED',
	IMPORT = 'IMPORT',
	EXPORT = 'EXPORT',
}

/**
 * Notification Payload
 */
export interface NotificationPayload {
	orderId?: number;
	url?: string;
	fileId?: string;
	notifyType?: string;
}

/**
 * Notification
 */
export interface Notifications {
	_id: string;
	notifyType: string;
	read: boolean;
	orderId?: number;
	url?: string;
}

/**
 * Notification List
 */
export interface NotificationList {
	data: Notification[];
	total: number;
}

/**
 * Notification Unread Payload
 */
export interface NotificationUnread {
	count: number;
}

/**
 * Notification Pagination
 */
export interface NotificationSearch {
	page?: number;
	limit?: number;
}