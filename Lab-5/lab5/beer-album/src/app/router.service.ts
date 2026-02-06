import { Injectable } from '@angular/core';
import { AppRoutes, HomeRoutes } from './types';

export const toApp: string[] = ['/'];
export const toHome: string[] = [...toApp, AppRoutes.HOME];

export const appRoutes = {
  index: toApp,
  home: {
    index: toHome,
    add: [...toHome, HomeRoutes.ADD],
    wiew: [...toHome, HomeRoutes.WIEW]
  }
}
@Injectable({
  providedIn: 'root'
})
export class RouterService {

}
