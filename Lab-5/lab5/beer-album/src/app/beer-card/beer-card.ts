import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatLabel } from '@angular/material/form-field';
import { IBeer } from '../services/data.service';
@Component({
  selector: 'app-beer-card',
  imports: [MatCardModule, MatButtonModule, MatLabel],
  templateUrl: './beer-card.html',
  styleUrl: './beer-card.scss',
})
export class BeerCard {
  @Input() album!: IBeer
  public logHello(): void {
    console.log("Открыть карточку");
  }
}
