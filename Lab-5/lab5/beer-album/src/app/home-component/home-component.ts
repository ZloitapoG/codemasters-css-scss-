import { ChangeDetectionStrategy, Component, inject, OnInit} from '@angular/core';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { DataService } from '../services/data.service';
import { IBeer } from '../types';
import { BeerCard } from '../beer-card/beer-card';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-home-component',
  imports: [RouterModule, BeerCard, AsyncPipe],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit{
  public album$ = new Observable<IBeer[]>() // Хорошо сделано

  private _dataService = inject(DataService);
  public ngOnInit(): void {
    this.album$ = this._dataService.getAlbum();
  }
}
