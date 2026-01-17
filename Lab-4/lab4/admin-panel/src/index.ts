/*
  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, но лучше поправить (рекомендация)
  ✅ - Хорошо сделано
  💡 - Подсказка или альтернативный вариант
*/
import { getQuizData, getAnswerData } from "./api";
import { createMain, createQuestionsCount, readingQuestions, answerVisible } from "./domModules";
import { setInitListenerEdit,setInitListenerCheck, setInitListenerMinus, setInitListenerPlus } from "./utils";
import type { ICorrectAnswer, IQuestions} from "../../quiz/src/modules/types";
import { icons } from "./viki";
// ❌ Используешь require вместо import. Это CommonJS стиль, а у тебя ES modules.
// Должно быть: import './input.css';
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
    // ❌ Теряешь информацию об исходной ошибке. Если сервер вернул 500 или 404 - ты этого не узнаешь.
    // Должно быть: catch (error) { throw new Error(`...${error instanceof Error ? error.message : error}`); }
    } catch {
        throw new Error(`Проблемы при соединении с сервером`);
    }
});