import { Injectable } from '@angular/core';
import { AppRoutes, HomeRoutes } from './types';

export const toApp: string[] = ['/'];
export const toHome: string[] = [...toApp, AppRoutes.HOME];

// Хорошо сделано
export const appRoutes = {
  index: toApp,
  add: [...toApp,HomeRoutes.ADD],
  wiew: [...toApp, HomeRoutes.WIEW]
}
@Injectable({
  providedIn: 'root'
})
export class RouterService {

}
