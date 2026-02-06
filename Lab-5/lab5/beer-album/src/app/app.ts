import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { GridComponent } from './grid-component/grid-component'; 
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [ GridComponent, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  //protected readonly title = signal('beer-album');
}
