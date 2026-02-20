import { ChangeDetectionStrategy, Component, signal, inject, OnInit } from '@angular/core';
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
import { ActivatedRoute } from '@angular/router';
import { Spinner } from '../spinner/spinner';
@Component({
  selector: 'app-sign-in',
  templateUrl: 'sign-in.html',
  styleUrl: 'sign-in.scss',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule, Spinner],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignIn implements OnInit {
  appRoutes = appRoutes;
  readonly dialog = inject(MatDialog);
  public loginForm: FormGroup<{
    login: FormControl<string>;
    password: FormControl<string>;
  }> | undefined;
  private _checkUser = inject(FindUserService);
  private _snackBar = inject(MatSnackBar);
  private _activatedRoute = inject(ActivatedRoute);
  durationInSeconds = 5;
  isLoading = false;
  private _formBuilder = inject(FormBuilder)
  public ngOnInit() {
    this._activatedRoute.data.subscribe(() => {
      console.log(this._activatedRoute)
    })

    this.loginForm = this._formBuilder.nonNullable.group({
      login: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  public checkUser() {
    this.isLoading = true;
    this._checkUser.getUser(
      this.loginForm!
    )?.subscribe({
      next: (userExists) => {
        if (userExists) {
          this.isLoading = false;
          const login = this.loginForm!.value.login;
          if (login) { localStorage.setItem('currentUser', login); }
          this.openDialog();
        } else {
          this.isLoading = false;
          this._snackBar.open(`Неверный логин или пароль`, 'Close', { duration: this.durationInSeconds * 1000 });
        }
        this.loginForm?.reset();
      },
      error: (error) => {
        this.isLoading = false;
        this._snackBar.open(`Ошибка` + error.message, 'Close', { duration: this.durationInSeconds * 1000 })
      }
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