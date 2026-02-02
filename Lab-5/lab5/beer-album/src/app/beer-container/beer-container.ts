import { Component, inject, OnInit } from '@angular/core';
import { BeerCard } from '../beer-card/beer-card';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { DataService, IBeer } from '../services/data.service';
@Component({
  selector: 'app-beer-container',
  imports: [BeerCard, AsyncPipe],
  templateUrl: './beer-container.html',
  styleUrl: './beer-container.scss',
})
export class BeerContainer implements OnInit {
public album$: Observable<IBeer[]> = new Observable;

private _dataService = inject(DataService);
public ngOnInit(): void {
  this.album$ = this._dataService.getAlbum();
}
}
