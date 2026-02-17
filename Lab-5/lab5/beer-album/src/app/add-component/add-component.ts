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
@Component({
  selector: 'app-add-component',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, RouterLink, MatAnchor, MatButtonModule, ReactiveFormsModule, CommonModule, BackgroundDirective],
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
  public form1: FormGroup<{
    picture: FormControl<string>;
  }> | undefined;

  public form2: FormGroup<{
    avb: FormControl<string>;
    og: FormControl<string>;
    ibu: FormControl<string>;
  }> | undefined;

  public form3: FormGroup<{
    variety: FormControl<string>;
    name: FormControl<string>;
    brewery: FormControl<string>;
  }> | undefined;

  public form4: FormGroup<{
    taste: FormControl<string>;
    aftertaste: FormControl<string>;
    additionaly: FormControl<string>;
  }> | undefined;

  public form5: FormGroup<{
    foodPairing: FormControl<string>;
    price: FormControl<string>;
  }> | undefined;

  constructor(private _formBuilder: FormBuilder) { }
  public ngOnInit() {
    this.form1 = this._formBuilder.nonNullable.group({
      picture: ['', [Validators.required]]
    })
    this.form2 = this._formBuilder.nonNullable.group({
      avb: ['', [Validators.max(8), Validators.required]],
      og: ['', [Validators.max(30), Validators.required]],
      ibu: ['', [Validators.max(120), Validators.required]]
    })
    this.form3 = this._formBuilder.nonNullable.group({
      variety: [''],
      name: ['', [createBeerCharValidator(30), Validators.required]],
      brewery: ['', [createBeerCharValidator(30), Validators.required]]
    })
    this.form4 = this._formBuilder.nonNullable.group({
      taste: ['', [createBeerCharValidator(70), Validators.required]],
      aftertaste: ['', [createBeerCharValidator(70), Validators.required]],
      additionaly: ['', [createBeerCharValidator(70), Validators.required]]
    })
    this.form5 = this._formBuilder.nonNullable.group({
      foodPairing: ['', [createBeerCharValidator(140), Validators.required]],
      price: ['', [createBeerCharValidator(7), Validators.required]]
    })
  }
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.form1?.patchValue({
        picture: file.name
      });
      this.imagePath = `./assets/image/${file.name}`;
    }
  }
  public submitBeer() {
    this._additionBeer.additionBeer(
      this.form1!,
      this.form2!,
      this.form3!,
      this.form4!,
      this.form5!
    )?.subscribe({
      next: (newBeer) => {
        //alert(`Пиво "${newBeer.name}" успешно добавлено!`); // Лучше избежать использование alert. Вместо этого можешь использовать toast нотификации из angular material.  Alert - нативное решение, оно имеет, мягко говоря, не очень красивый UI. Вместо этого старайся использовать модалки/toast нотификации и прочее
        this._snackBar.open(`Пиво "${newBeer.name}" успешно добавлено!`, 'Close', { duration: this.durationInSeconds * 1000 });
        this.form1?.reset();
        this.form2?.reset();
        this.form3?.reset();
        this.form4?.reset();
        this.form5?.reset()
      },
      // error: (error) => alert('Ошибка: ' + error.message)
      error: (error) => this._snackBar.open(`Ошибка` + error.message, 'Close', { duration: this.durationInSeconds * 1000 })
    })
  }
}
