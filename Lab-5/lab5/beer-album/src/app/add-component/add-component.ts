import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { IVariety } from '../types';
import { appRoutes } from '../router.service';
import { MatAnchor } from "@angular/material/button";
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { AdditionService } from '../services/addition';
import { CommonModule } from '@angular/common';
import { createBeerCharValidator } from '../symbol-col.validator';
import { BackgroundDirective } from '../background.directive';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Dialog } from '@angular/cdk/dialog';
import { Rating } from '../rating/rating';
@Component({
  selector: 'app-add-component',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, RouterLink, MatAnchor, MatButtonModule, ReactiveFormsModule, CommonModule, BackgroundDirective, Rating],
  templateUrl: './add-component.html',
  styleUrl: './add-component.scss',
})
export class AddComponent {
  imagePath: string = './404-balalaika.png';
  appRoutes = appRoutes;
  // Названия переменных/свойств класса/методов всегда с маленькой буквы. С большой будут только имена классов 
  private _additionBeer = inject(AdditionService);
  private _snackBar = inject(MatSnackBar);
  durationInSeconds = 5;
  beerRating: number = 3;

  onRatingChange(rating: number) {
    console.log('Новый рейтинг:', rating);
    // Здесь можете сохранять значение
  }
  variety: IVariety[] = [
    { value: 'lager', viewValue: 'LAGER' },
    { value: 'ale', viewValue: 'ALE' },
    { value: 'pale-ale', viewValue: 'PALE ALE' },
    { value: 'stout', viewValue: 'STOUT' },
    { value: 'india-pale-ale', viewValue: 'INDIA PALE ALE(IPA)' },
    { value: 'imperial(russian)-stout', viewValue: 'IMPERIAL(RUSSIAN) STOUT' },
    { value: 'pilsner', viewValue: 'PILSNER' },
    { value: 'other', viewValue: 'other...' },
  ];
  /*
    1. Молодец, что используешь реактивные формы 
    2. Это всё одна большая форма (FormGroup) в которой будут несколько других formGroup 
   */

  public addBeerForm: FormGroup<{
    picture: FormControl<string>;
    avb: FormControl<string>;
    og: FormControl<string>;
    ibu: FormControl<string>;
    rating: FormControl<number>;
    variety: FormControl<string>;
    name: FormControl<string>;
    brewery: FormControl<string>;
    taste: FormControl<string>;
    aftertaste: FormControl<string>;
    additionaly: FormControl<string>;
    foodPairing: FormControl<string>;
    price: FormControl<string>;
  }> | undefined;

  constructor(private _formBuilder: FormBuilder) { }
  public ngOnInit() {
    this.addBeerForm = this._formBuilder.nonNullable.group({
      picture: ['', [Validators.required]],
      avb: ['', [Validators.max(8), Validators.required]],
      og: ['', [Validators.max(30), Validators.required]],
      ibu: ['', [Validators.max(120), Validators.required]],
      rating: [3, [Validators.required]],
      variety: [''],
      name: ['', [createBeerCharValidator(30), Validators.required]],
      brewery: ['', [createBeerCharValidator(30), Validators.required]],
      taste: ['', [createBeerCharValidator(70), Validators.required]],
      aftertaste: ['', [createBeerCharValidator(70), Validators.required]],
      additionaly: ['', [createBeerCharValidator(70), Validators.required]],
      foodPairing: ['', [createBeerCharValidator(140), Validators.required]],
      price: ['', [createBeerCharValidator(7), Validators.required]]
    })

  }
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.addBeerForm?.patchValue({
        picture: file.name
      });
      this.imagePath = `./assets/image/${file.name}`;
    }
  }
  public submitBeer() {
    this._additionBeer.additionBeer(
      this.addBeerForm!
    )?.subscribe({
      next: (newBeer) => {
        //alert(`Пиво "${newBeer.name}" успешно добавлено!`); // Лучше избежать использование alert. Вместо этого можешь использовать toast нотификации из angular material.  Alert - нативное решение, оно имеет, мягко говоря, не очень красивый UI. Вместо этого старайся использовать модалки/toast нотификации и прочее
        this._snackBar.open(`Пиво "${newBeer.name}" успешно добавлено!`, 'Close', { duration: this.durationInSeconds * 1000 });
        this.addBeerForm?.reset();
      },
      // error: (error) => alert('Ошибка: ' + error.message)
      error: (error) => this._snackBar.open(`Ошибка` + error.message, 'Close', { duration: this.durationInSeconds * 1000 })
    })
  }

}
