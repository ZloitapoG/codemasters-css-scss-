import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BeerById } from '../services/beer-by-id';
import { Observable } from 'rxjs';
import { IBeer } from '../types';
@Component({
  selector: 'app-wiew-component',
  imports: [AsyncPipe],
  templateUrl: './wiew-component.html',
  styleUrl: './wiew-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WiewComponent implements OnInit {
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
