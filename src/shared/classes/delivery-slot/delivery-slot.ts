/**
 * Timing Payload
 */
export interface TimingPayload {
	open: number;
	close: number;
	isOpen: boolean;
	key: string;
	time: string;
}

/**
 * Slot Payload
 */
export interface SlotPayload {
	isOpen: boolean;
	timings: TimingPayload[];
}

/**
 * Timing
 */
export interface Timing {
	open: number;
	close: number;
	isOpen: boolean;
}

/**
 * Slot
 */
export interface Slot {
	_id: number;
	date: string;
	isOpen: boolean;
	timings: Timing[];
}

/**
 * Time Slot
 */
export interface TimeSlot {
	key: number;
	value: string;
}