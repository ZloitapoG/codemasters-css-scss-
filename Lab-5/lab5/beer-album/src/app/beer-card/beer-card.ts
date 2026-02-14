import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { IBeer } from '../types';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
import { BackgroundDirective } from '../background.directive';
@Component({
  selector: 'app-beer-card',
  imports: [MatButtonModule, RouterLink, BackgroundDirective],
  templateUrl: './beer-card.html',
  styleUrl: './beer-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeerCard {
   appRoutes = appRoutes;
  @Input() album!: IBeer
}
