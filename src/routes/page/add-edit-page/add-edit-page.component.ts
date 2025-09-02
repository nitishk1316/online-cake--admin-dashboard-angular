import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { FormControl, Validators } from '@angular/forms';
import { PagePayload, Message, Page } from 'src/shared/classes';
import { PageService, HelperService } from 'src/shared/services';
import { ReactiveFormGroup } from 'src/shared/util';

@Component({
  selector: 'vc-add-edit-page',
  templateUrl: './add-edit-page.component.html',
  styleUrls: ['./add-edit-page.component.scss'],
})
export class AddEditPageComponent implements OnInit {
  public Editor = ClassicEditor;
  public pageForm = new ReactiveFormGroup<PagePayload>({
    title: new FormControl('', [Validators.required]),
    desc: new FormControl('', [Validators.required]),
  });
  public id: string;
  public loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private pageService: PageService,
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      if (this.id) {
        this.loading = true;
        this.pageService.getById(this.id).subscribe(
          (response: Page) => {
            this.pageForm.patchValue({
              title: response.title,
              desc: response.desc,
            });
            this.loading = false;
          },
          (error) => {
            this.loading = false;
            this.helperService.goToPage('/pages');
          }
        );
      }
    });
  }

  /**
   * Save page
   */
  save(): void {
    this.loading = true;
    this.pageService.update(this.id, this.pageForm.value).subscribe(
      (response: Message) => {
        this.loading = false;
        this.helperService.successMsg(response.message);
        this.helperService.goToPage('/pages');
      },
      (error) => {
        this.loading = false;
        this.helperService.errorMsg(error.message);
      }
    );
  }
}
