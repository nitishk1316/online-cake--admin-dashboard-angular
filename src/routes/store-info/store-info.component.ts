import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import {} from 'google-maps';
import { FormControl, Validators } from '@angular/forms';
import { StorePayload, Store, Message } from 'src/shared/classes';
import { SettingService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

let map: google.maps.Map;
let marker: google.maps.Marker;
let center: google.maps.LatLngLiteral;
/*  */
@Component({
  selector: 'vc-store-info',
  templateUrl: './store-info.component.html',
  styleUrls: ['./store-info.component.scss'],
})
export class StoreInfoComponent implements OnInit {
  @ViewChild('gmap', { static: false }) gmap: ElementRef;
  public loading: boolean = false;

  public storeInfoForm = new ReactiveFormGroup<StorePayload>({
    storeName: new FormControl('', [Validators.required]),
    address: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    phoneNumber: new FormControl('', [Validators.required]),
    location: new ReactiveFormGroup({
      latitude: new FormControl(0, [Validators.required]),
      longitude: new FormControl(0, [Validators.required]),
    }),
  });

  constructor(
    private settingService: SettingService,
    private helperService: HelperService
  ) {}

  ngAfterViewInit(): void {
    map = new google.maps.Map(this.gmap.nativeElement, {
      zoom: 7,
      draggable: true,
    });
  }

  ngOnInit(): void {
    this.getStoreInfo();
  }

  /**
   * Get store info
   */
  getStoreInfo() {
    this.loading = true;
    this.settingService.getStore().subscribe(
      (response: Store) => {
        this.storeInfoForm.patchValue({
          storeName: response.storeName,
          address: response.address,
          email: response.email,
          phoneNumber: response.phoneNumber,
          location: response.location,
        });
        center = {
          lat: response.location.latitude,
          lng: response.location.longitude,
        };
        map.setCenter(center);
        marker = new google.maps.Marker({
          position: center,
          map: map,
          draggable: true,
        });
        marker.addListener('dragend', (evt) => this.markerDragEnd(evt));
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update store info
   */
  update(): void {
    this.loading = true;
    this.settingService.updateStore(this.storeInfoForm.value).subscribe(
      (response: Message) => {
        this.loading = false;
        this.helperService.successMsg(response.message);
        this.getStoreInfo();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Drag marker on map to select location
   * @param $event
   */
  markerDragEnd($event) {
		this.storeInfoForm.patchValue({
			location: {
				latitude: $event.latLng.lat(),
				longitude: $event.latLng.lng()
			}
		});
  }
}
