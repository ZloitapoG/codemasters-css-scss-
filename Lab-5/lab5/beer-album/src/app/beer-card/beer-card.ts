import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { IBeer } from '../types';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
@Component({
  selector: 'app-beer-card',
  imports: [MatCardModule, MatButtonModule, RouterLink],
  templateUrl: './beer-card.html',
  styleUrl: './beer-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeerCard {
   appRoutes = appRoutes;
  @Input() album!: IBeer
  public logHello(): void {
    console.log("Открыть карточку");
  }
}
