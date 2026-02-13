import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { HeaderImg } from './header-img/header-img';
import { BeerContainer } from './beer-container/beer-container';
import { RouterModule } from '@angular/router';
export interface Tile {
  color?: string;
  cols: number;
  rows: number;
  text?: string;
}
@Component({
  selector: 'app-root',
  imports: [MatGridListModule, HeaderImg, BeerContainer, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  //protected readonly title = signal('beer-album');
    tiles: Tile[] = [
      { cols: 10, rows:  4},
      { cols: 10, rows: 13 },
      { cols: 10, rows: 1 },
    ];
}
