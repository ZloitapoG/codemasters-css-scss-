import { ChangeDetectionStrategy, Component} from '@angular/core';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
import { RouterModule } from '@angular/router';
import { BackgroundDirective } from '../background.directive';
@Component({
  selector: 'app-beer-container',
  imports: [RouterLink, RouterModule, BackgroundDirective],
  templateUrl: './beer-container.html',
  styleUrl: './beer-container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeerContainer {
  appRoutes = appRoutes;
  
}
