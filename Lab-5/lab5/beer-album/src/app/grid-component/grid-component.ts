import { Component } from '@angular/core';
import {MatGridListModule} from '@angular/material/grid-list';
import { HeaderImg } from '../header-img/header-img';
import { BeerContainer } from '../beer-container/beer-container';
export interface Tile {
  color?: string;
  cols: number;
  rows: number;
  text?: string;
}
@Component({
  selector: 'app-grid-component',
  imports: [MatGridListModule, HeaderImg, BeerContainer],
  templateUrl: './grid-component.html',
  styleUrl: './grid-component.scss',
})
export class GridComponent {
  tiles: Tile[] = [
    {cols: 10, rows: 4},
    {cols: 1, rows: 13},
    {cols: 8, rows: 13},
    {cols: 1, rows: 13},
    {text: 'Употребление оставьте профессионалам', cols: 10, rows: 1},
  ];
}
