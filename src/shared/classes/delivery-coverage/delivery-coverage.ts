import { MapLocation } from "../common/common";

/**
 * Delivery Coverage Payload
 */
export interface DeliveryCoveragePayload {
	coordinates: MapLocation[];
}

/**
 * Delivery Coverage
 */
export interface DeliveryCoverage {
	_id: number;
	name: string;
	coordinates: MapLocation[];
}

/**
 * Geometry
 */
export interface Geometry {
	type: string;
	coordinates: [[[number, number]]];
}