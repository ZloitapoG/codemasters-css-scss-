import { getQuizData } from "./api";
import {createMain} from "./utils"
import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
require('./input.css');
//let quizQuestions: IQuestions[];
console.log('Admin panel loaded');
//document.addEventListener("DOMContentLoaded", async function () {
 // try {
 //   const questions = await getQuizData();
    //функция отрисовки для main void():
    createMain();
 
 // } catch {
 //   throw new Error(`Элемент не идентифицирован`);
 // }
//});