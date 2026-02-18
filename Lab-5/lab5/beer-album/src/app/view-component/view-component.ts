import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BeerByIdService } from '../services/beer-by-id';
import { Observable } from 'rxjs';
import { RouterLink } from "@angular/router";
import { IBeer } from '../types';
import { appRoutes } from '../router.service';
import { BackgroundDirective } from '../background.directive';
import { Chart } from '../chart/chart';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-view-component',
  imports: [AsyncPipe, RouterLink, BackgroundDirective, Chart, Rating],
  templateUrl: './view-component.html',
  styleUrl: './view-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WiewComponent implements OnInit {
  appRoutes = appRoutes;
  private _route = inject(ActivatedRoute);
  private _dataService = inject(BeerByIdService);

  public beer$ = new Observable<IBeer>()

  public ngOnInit(): void {
    const id = this._route.snapshot.queryParams['id'];
    if (id) {
      this.beer$ = this._dataService.getBeer(Number(id));
    }
  }
}
