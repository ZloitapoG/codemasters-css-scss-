import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { BeerCard } from '../beer-card/beer-card';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { DataService } from '../services/data.service';
import { IBeer } from '../types';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
@Component({
  selector: 'app-beer-container',
  imports: [BeerCard, AsyncPipe, RouterLink],
  templateUrl: './beer-container.html',
  styleUrl: './beer-container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeerContainer implements OnInit {
  appRoutes = appRoutes;
  public album$ = new Observable<IBeer[]>()

  private _dataService = inject(DataService);
  public ngOnInit(): void {
    this.album$ = this._dataService.getAlbum();
  }
}
