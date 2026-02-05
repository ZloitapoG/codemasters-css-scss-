import { Routes } from '@angular/router';
import { NotFoundComponent } from './not-found-component/not-found-component';
import { WiewComponent } from './wiew-component/wiew-component';
import { HomeComponent } from './home-component/home-component';
import { AppRoutes } from './types';

export const routes: Routes = [
    {
        path: AppRoutes.HOME,
        component: HomeComponent
    },
    {
        path: AppRoutes.WIEW,
        component: WiewComponent
    },
    {
        path: '',
        redirectTo: `/${AppRoutes.HOME}`,
        pathMatch: 'full'
    },
    {
        path: '**',
        component: NotFoundComponent
    }
];
