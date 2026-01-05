import { getQuizData, getAnswerData } from "./api";
import { createMain, createQuestionsCount, readingQuestions, answerVisible } from "./domModules"
import { editingQuestion, editingAnswer } from "./utils";
import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
require('./input.css');
//Сделать enum!
const innerEdit: string = '<i class="fa-regular fa-pen-to-square"></i>';
const innerPlus: string = '<i class="fa-regular fa-square-plus"></i>';
const innerMinus: string = '<i class="fa-regular fa-square-minus"></i>';
const innerCheck: string = '<i class="fa-regular fa-square-check"></i>';
console.log('Admin panel loaded');
createMain();
document.addEventListener("DOMContentLoaded", async function () {
    try {
        const questions: IQuestions[] = await getQuizData();
        createQuestionsCount(questions);
        readingQuestions(questions);
        const correctAnswers: IUserAnswers[] = await getAnswerData();
        answerVisible(correctAnswers);

        requestAnimationFrame(() => {
            const collectionButtons = document.querySelectorAll("button");
            console.log(collectionButtons.length);
            const editButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === innerEdit);
            console.log(editButtons.length);
            editButtons.forEach((button) => {
                const siblings = button.parentElement?.children;

                if (!siblings) { throw new Error('соседей у кнопки нет') }
                const firstButton = Array.from(siblings).find(el => el.innerHTML.includes(innerCheck)) as HTMLButtonElement;
                if (!firstButton) { throw new Error("не правильная структура страницы, check кнопка должна быть") }
                //ищем вторую кнопку или radio wrapper для editing   
                const secondButton = Array.from(siblings).find(el => el.innerHTML.includes(innerMinus)) as HTMLButtonElement | undefined;
                // Array.from(siblings).find(el=>el instanceof HTMLDivElement&&el.querySelector('input[type="radio"]') as HTMLDivElement);
                if (secondButton) {
                    button.addEventListener("click", () => {
                        button.disabled = true;
                        button.classList.remove("button_actve");
                        editingQuestion(firstButton, secondButton)
                    })
                }
                else {
                    button.addEventListener("click", () => {
                        button.disabled = true;
                        button.classList.remove("button_actve");
                        editingAnswer(firstButton)
                    })
                }
            })
        })
    } catch {
        throw new Error(`Проблемы при соединении с сервером`);
    }
});
//listenerInit();

