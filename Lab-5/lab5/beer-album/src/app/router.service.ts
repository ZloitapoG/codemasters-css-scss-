import { Injectable } from '@angular/core';
import { AppRoutes, HomeRoutes } from './types';

export const toApp: string[] = ['/'];
export const toHome: string[] = [...toApp, AppRoutes.HOME];

// Хорошо сделано
export const appRoutes = {
  index: toApp,
  home: toHome,
  add: [...toApp,HomeRoutes.ADD],
  wiew: [...toApp, HomeRoutes.WIEW],
  signIn: [...toApp, HomeRoutes.SIGNIN]
}
@Injectable({
  providedIn: 'root'
})
export class RouterService {

}
