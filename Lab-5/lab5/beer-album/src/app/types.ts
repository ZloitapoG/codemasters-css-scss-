// Отлично
export interface IUser {
    id: number;
    login: string;
    password: string;
}
export interface INewPrice{
    beerId: number;
    newPrice: number;
    date: string;
}
export interface IPrice {
    id: number;
    date: string;
    value: number;
}
export interface ISubChar {
    taste: string;
    aftertaste: string;
    additionally: string;
}
export interface IBeer {
    id: number;
    name: string;
    brewery: string;
    avb: number;
    og: number;
    ibu: number;
    rating: number;
    picture: string;
    type: string;
    food_pairing: string;
    subjective_characteristics: ISubChar;
    price_history: IPrice[];
}
export interface IVariety{
    value: string;
    viewValue: string;
}
export enum AppRoutes {
    HOME = "home"
}
export enum HomeRoutes {
    WIEW = "wiew",
    ADD = "add",
    SIGNIN = "signIn",
}
export const enum serverAssets {
    PICPATCH = "./assets/image/",
    DEVPORT = 3000,
    DEVPATH = "http://localhost",
}
