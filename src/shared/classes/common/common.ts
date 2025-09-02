/**
 * Location
 */
 export interface MapLocation {
	latitude: number;
	longitude: number;
}

export interface ConfirmDialogData {
  okLabel: string;
	cancelLabel: string;
	message: string;
}

export interface TableFilter {
	key: string;
	value: any;
}

export interface TitleValue {
	title: string;
	value: string;
}

/**
 * Message
 */
 export interface Message {
	message: string;
	status?;
	errors?: Array<string>;
}

/**
 * Image Payload
 */
 export interface ImageUpload {
	fileId: string;
	url: string;
	thumbnail: string;
}

/**
 * FileUrl
 */
 export interface FileUrl {
	url: string;
}