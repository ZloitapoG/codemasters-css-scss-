import { inject, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { IBeer, serverAssets } from '../types';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class Addition {
  private _URL = `${serverAssets.DEVPATH}:${serverAssets.DEVPORT}/album`;
  private _http = inject(HttpClient);

  // Методы называют с маленькой буквы (camelCase)
  // А чем form1, form2 и тп отличаются друг от друга? Почему бы просто не передавать сюда один объект с фиксированным интерфейсом?
  AdditionBeer(form1: FormGroup, form2: FormGroup, form3: FormGroup, form4: FormGroup, form5: FormGroup) {
    if (!form1 || !form2 || !form3 || !form4 || !form5) return;
    if (form1.invalid || form2.invalid || form3.invalid || form4.invalid || form5.invalid) {
      alert('Форма содержит ошибки');
      return;
    }
    const beerData: Omit<IBeer, 'id'> = {
      name: form3.value.name,
      brewery: form3.value.brewery,
      avb: Number(form2.value.avb),
      og: Number(form2.value.og),
      ibu: Number(form2.value.ibu),
      picture: `./assets/image/${form1?.value.picture || '404-balalaika.png'}`,
      type: form3.value.variety,
      food_pairing: form5.value.foodPairing,
      subjective_characteristics: {
        taste: form4.value.taste,
        aftertaste: form4.value.aftertaste,
        additionally: form4.value.additionaly
      },
      price_history:[
        {
          id: 1,
          date: new Date().toLocaleDateString('ru-RU'),
          value: Number(form5.value.price)
        }
      ]

    }
   return this._http.post<IBeer>(this._URL, beerData);
  }

}
