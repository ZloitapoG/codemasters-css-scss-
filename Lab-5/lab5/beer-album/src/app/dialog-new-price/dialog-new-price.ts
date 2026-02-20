import { Component, inject, Inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField } from '@angular/material/input';
import { MatLabel } from '@angular/material/input';
import { MatDialogActions, MatDialogClose, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdditionService } from '../services/addition';
import { INewPrice } from '../types';

@Component({
  selector: 'app-dialog-new-price',
  imports: [MatDialogActions, MatButton, MatFormField, MatLabel, MatInputModule, MatDialogClose, ReactiveFormsModule],
  templateUrl: './dialog-new-price.html',
  styleUrl: './dialog-new-price.scss',
})
export class DialogNewPrice {
  public newPrice: FormControl<number> = new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] });
  private _additionPrice = inject(AdditionService)
  private _snackBar = inject(MatSnackBar);
  durationInSeconds = 5;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { beerId: number },
    private dialogRef: MatDialogRef<DialogNewPrice>
  ) { }
  public addNewPrice() {
    if (this.newPrice.valid) {
      const data: INewPrice = {
        beerId: this.data.beerId,
        newPrice: Number(this.newPrice.value),
        date: new Date().toLocaleDateString('ru-RU')
      };
      console.log(data);
      this._additionPrice.additionPrice(data)?.subscribe({
        next: () => {
          this._snackBar.open(`Новая цена успешно добавлена!`, 'Close', { duration: this.durationInSeconds * 1000 });
          this.dialogRef.close(true);
        },
        error: (error) => this._snackBar.open(`Ошибка` + error.message, 'Close', { duration: this.durationInSeconds * 1000 })
      })
    } else {
      this._snackBar.open(`Поле содержит ошибки`, 'Close', { duration: this.durationInSeconds * 1000 });
      return;
    }
  }
}
