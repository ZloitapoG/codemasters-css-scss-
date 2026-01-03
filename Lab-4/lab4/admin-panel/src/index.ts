import { getQuizData, getAnswerData } from "./api";
import { createMain, createQuestionsCount, checkElemDOM, readingQuestions, answerVisible} from "./utils"
import type {IQuestions, IUserAnswers} from "../../quiz/src/modules/types";
require('./input.css');
//let quizQuestions: IQuestions[];
console.log('Admin panel loaded');
createMain();
document.addEventListener("DOMContentLoaded", async function () {
    try {
        const questions: IQuestions[] = await getQuizData();
        createQuestionsCount(questions);
        readingQuestions(questions);
        const correctAnswers: IUserAnswers[]= await getAnswerData();
        answerVisible(correctAnswers);

    } catch {
        throw new Error(`Элемент не идентифицирован`);
    }
});