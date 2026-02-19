import { Routes } from '@angular/router';
import { NotFoundComponent } from './not-found-component/not-found-component';
import { WiewComponent } from './view-component/view-component';
import { HomeComponent } from './home-component/home-component';
import { AddComponent } from './add-component/add-component';
import { AppRoutes, HomeRoutes } from './types';
import { SignIn } from './sign-in/sign-in';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    {
        path: AppRoutes.HOME,
        component: HomeComponent,
        canActivate: [authGuard]
    },
    {
        path: HomeRoutes.ADD,
        component: AddComponent,
        canActivate: [authGuard]
    },
    {
        path: HomeRoutes.WIEW,
        component: WiewComponent,
        canActivate: [authGuard]
    },
     {
        path: HomeRoutes.SIGNIN,
        component: SignIn,
    },
    {
        path: '',
        redirectTo: `/${HomeRoutes.SIGNIN}`,
        pathMatch: 'full'
    },
    {
        path: '**',
        component: NotFoundComponent
    }
];
