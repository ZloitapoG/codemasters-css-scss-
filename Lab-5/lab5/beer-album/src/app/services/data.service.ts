import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IBeer, serverAssets } from '../types';
@Injectable({
  providedIn: 'root'
})
export class DataService {
  private _URL = `${serverAssets.DEVPATH}:${serverAssets.DEVPORT}/album`;

  private _http = inject(HttpClient);

  getAlbum(): Observable<IBeer[]> {
    return this._http.get<IBeer[]>(this._URL)
  }
}