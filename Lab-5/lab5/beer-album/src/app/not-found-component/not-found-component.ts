import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
import { MatButtonModule } from '@angular/material/button';
import { BackgroundDirective } from '../background.directive';
@Component({
  selector: 'app-not-found-component',
  imports: [RouterLink, MatButtonModule, BackgroundDirective],
  templateUrl: './not-found-component.html',
  styleUrl: './not-found-component.scss',
})
export class NotFoundComponent {
appRoutes = appRoutes;
}
