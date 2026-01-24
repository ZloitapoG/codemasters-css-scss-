import { Component } from '@angular/core';
import {MatGridListModule} from '@angular/material/grid-list';

export interface Tile {
  color?: string;
  cols: number;
  rows: number;
  text: string;
}
@Component({
  selector: 'app-grid-component',
  imports: [MatGridListModule],
  templateUrl: './grid-component.html',
  styleUrl: './grid-component.scss',
})
export class GridComponent {
  tiles: Tile[] = [
    {text: 'Beer Album', cols: 6, rows: 4, color: 'lightblue'},
    {text: 'Пусто', cols: 1, rows: 13, color: 'pink'},
    {text: 'Коллекция', cols: 4, rows: 13, color: 'lightgreen'},
    {text: 'Пусто', cols: 1, rows: 13, color: 'pink'},
    {text: 'Употребление оставьте профессионалам', cols: 6, rows: 1, color: 'lightblue'},
  ];
}
