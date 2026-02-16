import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BeerById } from '../services/beer-by-id';
import { Observable } from 'rxjs';
import { RouterLink } from "@angular/router";
import { IBeer } from '../types';
import { appRoutes } from '../router.service';
import { Grafic } from "../grafic/grafic";
import { BackgroundDirective } from '../background.directive';

// View
@Component({
  selector: 'app-wiew-component',
  imports: [AsyncPipe, RouterLink, Grafic, BackgroundDirective],
  templateUrl: './wiew-component.html',
  styleUrl: './wiew-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WiewComponent implements OnInit {
  appRoutes = appRoutes;
  private _route = inject(ActivatedRoute);
  private _dataService = inject(BeerById);

  public beer$ = new Observable<IBeer>()

  public ngOnInit(): void {
    const id = this._route.snapshot.queryParams['id'];
    if (id) {
      this.beer$ = this._dataService.getBeer(Number(id));
    }
  }

}
