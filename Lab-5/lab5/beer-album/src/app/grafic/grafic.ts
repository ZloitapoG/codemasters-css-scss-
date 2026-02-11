import { Component, Input } from '@angular/core';
import { IPrice } from '../types';

@Component({
  selector: 'app-grafic',
  standalone: true,
  imports: [],
  templateUrl: './grafic.html',
  styleUrls: ['./grafic.scss']
})
export class Grafic {
  @Input() priceHistory: IPrice[] = [];
}