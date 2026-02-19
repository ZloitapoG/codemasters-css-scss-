import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IUser, serverAssets } from '../types';
import { FormGroup } from '@angular/forms';
@Injectable({
  providedIn: 'root',
})
export class FindUserService {
  private _URL = `${serverAssets.DEVPATH}:${serverAssets.DEVPORT}/users`;
  private _http = inject(HttpClient);
  private _snackBar = inject(MatSnackBar);
  durationInSeconds = 5;

  getUser(form: FormGroup) {
    if (!form) return;
    if (form.invalid) {
      this._snackBar.open(`Форма содержит ошибки`, 'Close', { duration: this.durationInSeconds * 1000 });
      return of(false);
    }
    const login = form.value.login;
    const password = form.value.password;
    return this._http.get<IUser[]>(`${this._URL}?login=${login}&password=${password}`).pipe(
      map(users => users.length > 0)
    );
  }
}