import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { IVariety } from '../types';
import { appRoutes } from '../router.service';
@Component({
  selector: 'app-add-component',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, RouterLink],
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
    { value: 'imperial(russian)-stout', viewValue: 'IMPERIAL(RUSSIAN) STOUT'},
    { value: 'pilsner', viewValue: 'PILSNER' },
    { value: 'other', viewValue: 'other...' },
  ];
  imagePath: string = '';
  public Hello(){
    console.log("Форма для загрузки картинки");
  }
}
