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
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { DialogNewPrice } from '../dialog-new-price/dialog-new-price';

@Component({
  selector: 'app-view-component',
  imports: [AsyncPipe, RouterLink, BackgroundDirective, Chart, Rating, MatButton],
  templateUrl: './view-component.html',
  styleUrl: './view-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WiewComponent implements OnInit {
  appRoutes = appRoutes;
  readonly dialog = inject(MatDialog);
  private _route = inject(ActivatedRoute);
  private _dataService = inject(BeerByIdService);

  public beer$ = new Observable<IBeer>()
  private _id = this._route.snapshot.queryParams['id'];
  private beerId: number | null = null;
  public ngOnInit(): void {
    if (this._id) {
      this.beerId = Number(this._id);
      this.beer$ = this._dataService.getBeer(Number(this._id));
    }
  }
  openDialog() {
    if (this.beerId) {
      const dialogRef= this.dialog.open(DialogNewPrice, {
        data: { beerId: this.beerId }
      });
      dialogRef.afterClosed().subscribe(result=>{
        if (result) {
        this.beer$ = this._dataService.getBeer(this.beerId!);
      }
      })
    }
  }
}
