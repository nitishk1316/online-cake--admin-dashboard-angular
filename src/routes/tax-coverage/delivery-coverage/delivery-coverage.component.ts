import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import {} from 'google-maps';
import { DeliveryCoverage, DeliveryCoveragePayload, MapLocation, Message, Store } from 'src/shared/classes';
import { HelperService, SettingService } from 'src/shared/services';

let poly: google.maps.Polyline;
let map: google.maps.Map;
let markers: google.maps.Marker[] = [];
let points: google.maps.LatLngLiteral[] = [];
let center: google.maps.LatLngLiteral;

@Component({
  selector: 'vc-delivery-coverage',
  templateUrl: './delivery-coverage.component.html',
  styleUrls: ['./delivery-coverage.component.scss'],
})
export class DeliveryCoverageComponent implements OnInit, AfterViewInit {
  @ViewChild('gmap', { static: false }) gmap: ElementRef;
  public loading: boolean = false;
  public deliveryCoverage: DeliveryCoveragePayload = {
    coordinates: [],
  };

  constructor(
    private settingService: SettingService,
    private helperService: HelperService
  ) {}

  ngAfterViewInit(): void {
    map = new google.maps.Map(this.gmap.nativeElement, { zoom: 7 });
    map.addListener('click', (evt) => this.addPoint(evt));
  }

  ngOnInit(): void {
    this.getStoreInfo();
    this.getDeliveryCoverage();
  }

  /**
   * Get store info
   */
  getStoreInfo() {
    this.loading = true;
    this.settingService.getStore().subscribe(
      (response: Store) => {
        center = {
          lat: response.location.latitude,
          lng: response.location.longitude,
        };
        map.setCenter(center);
        new google.maps.Marker({
          position: center,
          map: map,
        });
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Get Delivery Coverage
   */
  getDeliveryCoverage() {
    this.loading = true;
    this.settingService.getDeliveryCoverage().subscribe(
      (response: DeliveryCoverage) => {
        this.deliveryCoverage = response;
        points = [];
        markers = [];
        response.coordinates.forEach((data: MapLocation) => {
          this.addMarker({ lat: data.latitude, lng: data.longitude });
          points.push({ lat: data.latitude, lng: data.longitude });
        });
        this.createLines();
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Reset Coverage
   */
  reset() {
    this.setMapOnAll(null);
    markers = [];
    points = [];
    poly.setMap(null);
    this.createLines();
  }

  /**
   * Undo last points
   */
  undo() {
    const path = poly.getPath();
    path.pop();
    const marker = markers.pop();
    marker.setMap(null);
  }

  /**
   * Update Coverage
   */
  update(): void {
    this.loading = true;
    points.push(points[0]);
    const coordinates: MapLocation[] = [];
    points.forEach((p) => {
      coordinates.push({ latitude: p.lat, longitude: p.lng });
    });
    this.settingService
      .updateDeliveryCoverage({ coordinates: coordinates })
      .subscribe(
        (response: Message) => {
          this.loading = false;
          this.getDeliveryCoverage();
          this.helperService.successMsg(response.message);
        },
        (error) => (this.loading = false)
      );
  }

  /**
   * Create Map lines
   */
  createLines() {
    poly = new google.maps.Polyline({
      path: points,
      geodesic: true,
    });
    poly.setMap(map);
  }

  /**
   * Add marker
   * @param location
   */
  addMarker(location: google.maps.LatLngLiteral) {
    const marker = new google.maps.Marker({
      position: location,
      map: map,
      icon:
        'https://developers.google.com/maps/documentation/javascript/examples/full/images/info-i_maps.png',
    });
    markers.push(marker);
  }

  /**
   * Add point to line
   * @param event
   */
  addPoint(event: google.maps.MapMouseEvent) {
    const path = poly.getPath();
    path.push(event.latLng);
    this.addMarker({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    points.push({ lat: event.latLng.lat(), lng: event.latLng.lng() });
  }

  /**
   * Reset marker
   * @param map
   */
  setMapOnAll(map: google.maps.Map | null) {
    for (let i = 0; i < markers.length; i++) {
      markers[i].setMap(map);
    }
  }
}
