import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { BeerCardInfo } from '../beer-card-info/beer-card-info';
@Component({
  selector: 'app-beer-card',
  imports: [MatCardModule, MatButtonModule, BeerCardInfo],
  templateUrl: './beer-card.html',
  styleUrl: './beer-card.scss',
})
export class BeerCard {

}
