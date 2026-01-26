import { Component } from '@angular/core';
import { BeerCard } from '../beer-card/beer-card';
@Component({
  selector: 'app-beer-container',
  imports: [BeerCard],
  templateUrl: './beer-container.html',
  styleUrl: './beer-container.scss',
})
export class BeerContainer {

}
