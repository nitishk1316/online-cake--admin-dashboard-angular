import { MapLocation } from '../common/common';

/**
 * Address
 */
export interface Address {
	_id: number;
	name: string;
	address: string;
	flat: string;
	street: string;
	mobileNumber?: string;
	addressType: string;
	location: MapLocation;
	country: string;
}