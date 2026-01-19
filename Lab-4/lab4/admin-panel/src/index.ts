/*
  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, но лучше поправить (рекомендация)
  ✅ - Хорошо сделано
  💡 - Подсказка или альтернативный вариант
*/
import { getAnswerData } from "./api";
import { getQuizData } from "../../shared/shared";
import { createMain, createQuestionsCount, readingQuestions, answerVisible } from "./dom-modules";
import { setInitListenerEdit, setInitListenerCheck, setInitListenerMinus, setInitListenerPlus} from "./utils";
import type { ICorrectAnswer, IQuestions } from "../../shared/types";
// ❌ Используешь require вместо import. Это CommonJS стиль, а у тебя ES modules.
// Должно быть: 
import './input.css';
//require('./input.css');
createMain();
export async function loadQuiz() {
    try {
        const questions: IQuestions[] = await getQuizData();
        createQuestionsCount(questions);
        readingQuestions(questions);
        const correctAnswers: ICorrectAnswer[] = await getAnswerData();
        answerVisible(correctAnswers);

        requestAnimationFrame(() => {
            let collectionButtons = document.querySelectorAll('button[data-action="edit"]');
            const editButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerEdit(editButtons);

            collectionButtons = document.querySelectorAll('button[data-action="check"]');
            const checkButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerCheck(checkButtons);

            collectionButtons = document.querySelectorAll('button[data-action="del"]');
            const minusButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerMinus(minusButtons);

            collectionButtons = document.querySelectorAll('button[data-action="add"]');
            const plusButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerPlus(plusButtons);
        });
        // ❌ Теряешь информацию об исходной ошибке. Если сервер вернул 500 или 404 - ты этого не узнаешь.
        // Должно быть: catch (error) { throw new Error(`...${error instanceof Error ? error.message : error}`); }
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка сервера при загрузке ответов или вопросов : ${error.message}` : "Неизвестная ошибка при загрузке страницы");
    }
}
document.addEventListener("DOMContentLoaded", () => loadQuiz());
/*document.addEventListener("DOMContentLoaded", async function () {
    try {
        const questions: IQuestions[] = await getQuizData();
        createQuestionsCount(questions);
        readingQuestions(questions);
        const correctAnswers: ICorrectAnswer[] = await getAnswerData();
        answerVisible(correctAnswers);

        requestAnimationFrame(() => {
            let collectionButtons = document.querySelectorAll('button[data-action="edit"]');
            const editButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerEdit(editButtons);

            collectionButtons = document.querySelectorAll('button[data-action="check"]');
            const checkButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerCheck(checkButtons);

            collectionButtons = document.querySelectorAll('button[data-action="del"]');
            const minusButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerMinus(minusButtons);

            collectionButtons = document.querySelectorAll('button[data-action="add"]');
            const plusButtons = Array.from(collectionButtons).filter(btn => btn instanceof HTMLButtonElement);
            setInitListenerPlus(plusButtons);
        });
        // ❌ Теряешь информацию об исходной ошибке. Если сервер вернул 500 или 404 - ты этого не узнаешь.
        // Должно быть: catch (error) { throw new Error(`...${error instanceof Error ? error.message : error}`); }
    } catch(error) {
        throw new Error(error instanceof Error ? `Ошибка сервера при загрузке ответов или вопросов : ${error.message}` : "Неизвестная ошибка при загрузке страницы");
    }
});*/