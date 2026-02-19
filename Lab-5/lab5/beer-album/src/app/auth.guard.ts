import { Router } from "@angular/router";
import { inject } from "@angular/core";
import { HomeRoutes } from "./types";

export const authGuard = () => {
    const router = inject(Router);
    const isAuth = !!localStorage.getItem('currentUser');

    if (isAuth) { return true }

    return router.parseUrl(`/${HomeRoutes.SIGNIN}`)
}