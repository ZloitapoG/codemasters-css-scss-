import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IPrice {
  id: number;
  date: Date;
  value: number;
}
export interface ISubChar {
  taste: string;
  aftertaste: string;
  additionally: string;
}
export interface IBeer {
  id: number;
  name: string;
  brewery: string;
  avb: number;
  og: number;
  ibu: number;
  picture: string;
  type: string;
  food_pairing: string;
  subjective_characteristics: ISubChar;
  price_history: IPrice[];
}
@Injectable({
  providedIn: 'root'
})
export class DataService {
  private _URL = `http://localhost:3000/album`;

  private _http = inject(HttpClient);

  getAlbum(): Observable<IBeer[]> {
    return this._http.get<IBeer[]>(this._URL)
  }
}
