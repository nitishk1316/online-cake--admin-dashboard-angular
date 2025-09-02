const moment = require('moment');
import { Moment } from 'moment';

/**
 * Get current date
 * @params milliseconds
 * @return Moment - Moment date object
 */
export function getCurrentDate(milliseconds: number = null): Moment {
	return milliseconds ? moment(milliseconds).utc(): moment().utc();
}

/**
 * Get time based on miutes
 * @params minute
 * @return string - Time
 */
export function getTimeByMinute(minute: number): string {
	return moment.utc().startOf('day').add(minute, 'minutes').format('hh:mm A')
}

/**
 * Format date
 * @params date
 * @return string - Date
 */
export function formatDate(date: string, format: string = 'DD MMM YYYY'): string {
	return moment(date).utc().locale('en').format(format);
}

/**
 * Get date from year, month, date
 * @params y
 * @params m
 * @params d
 */
export function getDateForReport(y: number, m: number, d: number) {
	return moment({ y: y, M: m, d: d });
}

/**
 * Get Date and Time
 * @params date
 */
export function getDateTime(date: string): string {
	return moment(date).utc().locale('en').format('DD-MMM-YYYY hh:mm A');
}

/**
 * Get Date
 * @params date
 */
export function getDate(date: string): string {
	return moment(date).utc().locale('en').format('DD-MMM-YYYY');
}

/**
 * Get Slot date
 * @params dayId
 */
export function getSlotDate(dayId: number): string {
	return moment().utc().add(dayId, 'days').format('DD MMM');
}

/**
 * Get Slot Day
 * @params dayId
 */
export function getSlotDay(dayId: number): string {
	return moment().utc().add(dayId, 'days').format('ddd');
}

/**
 * Get Slot Date and Day
 * @params dayId
 */
export function getSlotDateDay(dayId: number): string {
	return moment().utc().add(dayId, 'days').format('dddd, DD MMM YYYY');
}

/**
 * get Slot Weekday
 */
export function getSlotWeekday(): number {
	return moment().utc().weekday();
}

export function getDeliveryDate(addDay: number): string {
	return moment().startOf('week').add(addDay, 'days').format('DD-MMM-YYYY');
}