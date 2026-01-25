import { Component } from '@angular/core';
import {MatGridListModule} from '@angular/material/grid-list';
import { HeaderImg } from '../header-img/header-img';
import { BeerList } from '../beer-list/beer-list';
export interface Tile {
  color?: string;
  cols: number;
  rows: number;
  text?: string;
}
@Component({
  selector: 'app-grid-component',
  imports: [MatGridListModule, HeaderImg, BeerList],
  templateUrl: './grid-component.html',
  styleUrl: './grid-component.scss',
})
export class GridComponent {
  tiles: Tile[] = [
    {cols: 6, rows: 4},
    {cols: 1, rows: 13},
    {text: 'Коллекция', cols: 4, rows: 13, color: 'lightgreen'},
    {cols: 1, rows: 13},
    {text: 'Употребление оставьте профессионалам', cols: 6, rows: 1},
  ];
}
