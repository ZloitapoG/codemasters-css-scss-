import { ChangeDetectionStrategy, Component, inject} from '@angular/core';
import { RouterLink, Router } from "@angular/router";
import { appRoutes } from '../router.service';
import { RouterModule } from '@angular/router';
import { BackgroundDirective } from '../background.directive';
import { HomeRoutes } from '../types';
@Component({
  selector: 'app-beer-container',
  imports: [RouterLink, RouterModule, BackgroundDirective],
  templateUrl: './beer-container.html',
  styleUrl: './beer-container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeerContainer {
  appRoutes = appRoutes;
  private router = inject(Router);

   isAuthenticated(): boolean {
    return !!localStorage.getItem('currentUser');
  }
  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate([`/${HomeRoutes.SIGNIN}`]);
}
}
