import { getQuizData, getAnswerData } from "./api";
import { createMain, createQuestionsCount, readingQuestions, answerVisible } from "./domModules"
import { editingQuestion, editingAnswer, setInitListenerEdit } from "./utils";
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

        })
    } catch {
        throw new Error(`Проблемы при соединении с сервером`);
    }
});
//listenerInit();

