import { Component, signal } from '@angular/core';
import { GridComponent } from './grid-component/grid-component'; 
@Component({
  selector: 'app-root',
  imports: [ GridComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('beer-album');
}
