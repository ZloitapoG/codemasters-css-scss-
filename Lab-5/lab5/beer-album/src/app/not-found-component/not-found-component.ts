import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-not-found-component',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './not-found-component.html',
  styleUrl: './not-found-component.scss',
})
export class NotFoundComponent {
appRoutes = appRoutes;
}
