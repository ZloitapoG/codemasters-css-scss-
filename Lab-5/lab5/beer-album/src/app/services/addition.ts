import { inject, Injectable } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { IBeer, IPrice, INewPrice, serverAssets } from '../types';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AdditionService {
  private _URL = `${serverAssets.DEVPATH}:${serverAssets.DEVPORT}/album`;
  private _http = inject(HttpClient);
  private _snackBar = inject(MatSnackBar);
  durationInSeconds = 5;

  // Методы называют с маленькой буквы (camelCase)
  // А чем form1, form2 и тп отличаются друг от друга? Почему бы просто не передавать сюда один объект с фиксированным интерфейсом?
  additionBeer(form: FormGroup) {
    if (!form) return;
    if (form.invalid) {
      //alert('Форма содержит ошибки');
      this._snackBar.open(`Форма содержит ошибки`, 'Close', { duration: this.durationInSeconds * 1000 });
      return;
    }
    const beerData: Omit<IBeer, 'id'> = {
      name: form.value.name,
      brewery: form.value.brewery,
      avb: Number(form.value.avb),
      og: Number(form.value.og),
      ibu: Number(form.value.ibu),
      rating: form.value.rating,
      picture: `./assets/image/${form?.value.picture || '404-balalaika.png'}`,
      type: form.value.variety,
      food_pairing: form.value.foodPairing,
      subjective_characteristics: {
        taste: form.value.taste,
        aftertaste: form.value.aftertaste,
        additionally: form.value.additionaly
      },
      price_history:[
        {
          id: 1,
          date: new Date().toLocaleDateString('ru-RU'),
          value: Number(form.value.price)
        }
      ]

    }
   return this._http.post<IBeer>(this._URL, beerData);
  }
  additionPrice(data: INewPrice) {
    if (!data) return;

    return this._http.get<IBeer>(`${this._URL}/${data.beerId}`).pipe(
      switchMap(beer=>{
        const maxId = Math.max(...beer.price_history.map(p => p.id), 0);
         beer.price_history.push({
        id: maxId + 1,
        date: data.date,
        value: data.newPrice
      });
      return this._http.put<IBeer>(`${this._URL}/${data.beerId}`, beer);
      })
    )
  }
}
