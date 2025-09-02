import { Component, OnInit } from '@angular/core';
import { Slot, TimeSlot, SlotPayload, Message, Timing } from 'src/shared/classes';
import { DeliverySlotService, HelperService } from 'src/shared/services';

@Component({
  selector: 'vc-delivery-slot',
  templateUrl: './delivery-slot.component.html',
  styleUrls: ['./delivery-slot.component.scss'],
})
export class DeliverySlotComponent implements OnInit {
  public deliverySlots: Slot[];
  public timeList: TimeSlot[] = [];
  public loading: boolean = false;

  constructor(
    private dsService: DeliverySlotService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.timeList = this.dsService.getTimeList();
    this.getAll();
  }

  /**
   * Gert all slots
   */
  getAll() {
    this.loading = true;
    this.dsService.getAll().subscribe(
      (response: Slot[]) => {
        this.deliverySlots = response;
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Update slot time
   * @param slot
   */
  update(id: number, slot: SlotPayload): void {
    this.loading = true;
    this.dsService.update(id, slot).subscribe(
      (response: Message) => {
        this.loading = false;
        this.helperService.successMsg(response.message);
        this.getAll();
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }

  /**
   * Add time box in slot
   * @param index
   * @param timings
   */
  addTime(index: number, timings: Timing[]) {
    timings.splice(index + 1, 0, {
      open: 0,
      close: 0,
      isOpen: true,
    });
  }

  /**
   * Remove time box in slot
   * @param index
   * @param timings
   */
  removeTime(index: number, timings: Timing[]) {
    if (timings.length === 1) return false;
    timings.splice(index, 1);
  }
}
