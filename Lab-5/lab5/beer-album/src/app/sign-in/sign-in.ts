import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { appRoutes } from '../router.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogAge18 } from '../dialog-age18/dialog-age18';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FindUserService } from '../services/find-user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-sign-in',
  templateUrl: 'sign-in.html',
  styleUrl: 'sign-in.scss',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignIn {
  appRoutes = appRoutes;
  readonly dialog = inject(MatDialog);
  public loginForm: FormGroup<{
    login: FormControl<string>;
    password: FormControl<string>;
  }> | undefined;
  private _checkUser = inject(FindUserService);
  private _snackBar = inject(MatSnackBar);
  durationInSeconds = 5;
  constructor(private _formBuilder: FormBuilder) { }

  public ngOnInit() {
    this.loginForm = this._formBuilder.nonNullable.group({
      login: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  public checkUser() {
    this._checkUser.getUser(
      this.loginForm!
    )?.subscribe({
      next: (userExists) => {
        if (userExists) {
            this.openDialog();
        } else {
          this._snackBar.open(`Неверный логин или пароль`, 'Close', { duration: this.durationInSeconds * 1000 });
        }
        this.loginForm?.reset();
      },
      error: (error) => this._snackBar.open(`Ошибка` + error.message, 'Close', { duration: this.durationInSeconds * 1000 })
    })
  }
 openDialog() {
    this.dialog.open(DialogAge18);
  }
  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}