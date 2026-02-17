import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IBeer, serverAssets } from '../types';
@Injectable({
  providedIn: 'root',
})
// Не забывай добавлять окончание Service в конец класса
export class BeerByIdService {
  private _URL = `${serverAssets.DEVPATH}:${serverAssets.DEVPORT}/album`;

  private _http = inject(HttpClient);

  getBeer(id: number): Observable<IBeer> {
    return this._http.get<IBeer>(`${this._URL}/${id}`)
  }
}
