import { getQuizData, getAnswerData } from "./api";
import { createMain, createQuestionsCount, readingQuestions, answerVisible } from "./domModules";
import { setInitListenerEdit,setInitListenerCheck, setInitListenerMinus, setInitListenerPlus } from "./utils";
import type { ICorrectAnswer, IQuestions} from "../../quiz/src/modules/types";
import { icons } from "./viki";
require('./input.css');
createMain();
document.addEventListener("DOMContentLoaded", async function () {
    try {
        const questions: IQuestions[] = await getQuizData();
        createQuestionsCount(questions);
        readingQuestions(questions);
        const correctAnswers: ICorrectAnswer[] = await getAnswerData();
        answerVisible(correctAnswers);

        requestAnimationFrame(() => {
            const collectionButtons = document.querySelectorAll("button");
            const editButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerEdit);
            setInitListenerEdit(editButtons);
            const checkButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerCheck);
            setInitListenerCheck(checkButtons);
            const minusButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerMinus);
            setInitListenerMinus(minusButtons);
            const plusButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerPlus);
            setInitListenerPlus(plusButtons);
        });
    } catch {
        throw new Error(`Проблемы при соединении с сервером`);
    }
});