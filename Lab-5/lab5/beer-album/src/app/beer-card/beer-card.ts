import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { IBeer } from '../services/data.service';
@Component({
  selector: 'app-beer-card',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './beer-card.html',
  styleUrl: './beer-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeerCard {
  @Input() album!: IBeer
  public logHello(): void {
    console.log("Открыть карточку");
  }
}
