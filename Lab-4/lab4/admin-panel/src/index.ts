import { getQuizData, getAnswerData } from "./api";
import { createMain, createQuestionsCount, readingQuestions, answerVisible } from "./domModules"
import { editingQuestion, editingAnswer, setInitListenerEdit, setAnswer, setQuestion } from "./utils";
import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
import { icons } from "./viki";
require('./input.css');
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
            const editButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerEdit);
            setInitListenerEdit(editButtons);
            const checkButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerCheck);
            console.log(checkButtons.length);
            //setInitListenerCheck(checkButtons);
            checkButtons.forEach((button) => {
                const siblings = button.parentElement?.children;
                if (!siblings) { throw new Error('соседей у кнопки нет') }
                const firstButton = Array.from(siblings).find(el => el.innerHTML.includes(icons.innerEdit)) as HTMLButtonElement;
                if (!firstButton) { throw new Error("не правильная структура страницы, check кнопка должна быть") }
                const secondButton = Array.from(siblings).find(el => el.innerHTML.includes(icons.innerMinus)) as HTMLButtonElement | undefined;
                if (secondButton) {
                    button.addEventListener("click", () => {
                        button.disabled = false;
                        button.classList.remove("button_actve");
                        setQuestion(firstButton, secondButton)
                    })
                }
                else {
                    button.addEventListener("click", () => {
                        button.disabled = false;
                        button.classList.remove("button_actve");
                        setAnswer(firstButton);
                    })
                }
            })

        })
    } catch {
        throw new Error(`Проблемы при соединении с сервером`);
    }
});
//listenerInit();

