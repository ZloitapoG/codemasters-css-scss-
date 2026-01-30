import { ChangeDetectionStrategy, Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { MatLabel } from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
@Component({
  selector: 'app-beer-card-info',
  imports: [MatCardModule, MatLabel, MatButtonModule],
  templateUrl: './beer-card-info.html',
  styleUrl: './beer-card-info.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeerCardInfo {
  public logHello() : void {
    console.log("Открыть карточку пива");
  }
}
