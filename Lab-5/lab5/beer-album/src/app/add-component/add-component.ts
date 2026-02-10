import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { IVariety } from '../types';
import { appRoutes } from '../router.service';
import { MatAnchor } from "@angular/material/button";
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-add-component',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, RouterLink, MatAnchor, MatButtonModule, ReactiveFormsModule],
  templateUrl: './add-component.html',
  styleUrl: './add-component.scss',
})
export class AddComponent {
  appRoutes = appRoutes;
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
  imagePath: string = '';
  public Hello() {
    console.log("Форма для загрузки картинки");
  }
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
      name: ['', [Validators.maxLength(30), Validators.required]],
      brewery: ['', [Validators.maxLength(30), Validators.required]]
    })
    this.form4 = this._formBuilder.nonNullable.group({
      taste: ['', [Validators.maxLength(70), Validators.required]],
      aftertaste: ['', [Validators.maxLength(70), Validators.required]],
      additionaly: ['', [Validators.maxLength(70), Validators.required]]
    })
     this.form5 = this._formBuilder.nonNullable.group({
      foodPairing: ['', [Validators.maxLength(140), Validators.required]],
      price: ['', [Validators.maxLength(7), Validators.required]]
    })

  }
  public submitForm2() {
    if (!this.form1 || !this.form2 || !this.form3 || !this.form4 || !this.form5) return;
    if (this.form1.invalid || this.form2.invalid || this.form3.invalid || this.form4.invalid || this.form5.invalid) {
      alert('Форма содержит ошибки');
      return;
    }
    console.log(this.form1.value.picture);
    console.log(this.form2.value.avb);
    console.log(this.form2.value.og);
    console.log(this.form2.value.ibu);
    console.log(this.form3.value.variety);
    console.log(this.form3.value.name);
    console.log(this.form3.value.brewery);
    console.log(this.form4.value.taste);
    console.log(this.form4.value.aftertaste);
    console.log(this.form4.value.additionaly);
    console.log(this.form5.value.foodPairing);
    console.log(this.form5.value.price);
  }
}
