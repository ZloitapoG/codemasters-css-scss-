import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { appRoutes } from '../router.service';
import { MatButton } from '@angular/material/button';
import { MatDialog,
MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
@Component({
  selector: 'app-dialog-age18',
  imports: [MatDialogActions, MatDialogClose, RouterLink, MatButton],
  templateUrl: './dialog-age18.html',
  styleUrl: './dialog-age18.scss',
})
export class DialogAge18 {
appRoutes = appRoutes;
}
