import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerDataSource } from './api.source';
import { environment } from 'src/environments/environment';

@Injectable()
export class ApiService {
  apiUrl: string = environment.API_URL;

  /**
   * Api Service
   * @params http
   */
  constructor(
    private http: HttpClient
  ) {
  }

  /**
   * GET request
   * @params url - url
   * @params params -- request parameters
   */
  public get(url: string, params = {}): Observable<any> {
    return this.http.get(this.apiUrl + url, { params: params });
  }

  /**
   * POST request
   * @params url - url
   * @params payload -- request body(payload)
   */
  public save(url: string, payload: Object): Observable<any> {
    return this.http.post(this.apiUrl + url, payload);
  }

  /**
   * PUT request
   * @params url - url
   * @params payload -- request body(payload)
   */
  public update(url: string, payload: Object): Observable<any> {
    return this.http.put(this.apiUrl + url, payload);
  }

  /**
   * DELETE request
   * @params url - url
   */
  public delete(url: string): Observable<any> {
    return this.http.delete(this.apiUrl + url);
  }

  /**
   * Get config for ng2 smart table
   * @params url
   */
  getAllConfig(url: string): ServerDataSource {
    return new ServerDataSource(this.http, { endPoint: this.apiUrl + url });
  }

  /**
   * Upload images
   * @params files
   */
  uploadImage(files: FileList): Observable<any> {
    const payload = new FormData();
    for (let i = 0; i < files.length; i++) {
      payload.append('files', files.item(i));
    }
    const headers = new HttpHeaders({});
    return this.http.post(
      this.apiUrl + `/admin/settings/upload`,
      payload,
      { headers: headers }
    );
  }
}
