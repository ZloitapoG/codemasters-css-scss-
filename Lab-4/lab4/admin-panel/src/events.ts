/*
  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, но лучше поправить
  ✅ - Хорошо сделано
  💡 - Подсказка
*/
import { checkElemDOM } from "./utils";
import { colVar } from "./viki";
import { updateQuestionApi, updateVariantApi, createQuestionApi, deleteQuestionApi } from "./api";
import { newQuestionForm, createMain} from "./dom-modules";
import { loadQuiz } from "./index";

export function editingAnswer(buttonCheck: HTMLButtonElement) {
    checkElemDOM(buttonCheck, 'buttonCheck');
    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_active");
    const siblings = buttonCheck.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет'); }
    const inputArea = Array.from(siblings).find(el => el instanceof HTMLInputElement) as HTMLInputElement;
    inputArea.disabled = false;
    inputArea.parentElement?.classList.add("question__variants-wrapper_edit");
}

export function editingQuestion(buttonCheck: HTMLButtonElement, buttonMinus: HTMLButtonElement) {
    checkElemDOM(buttonCheck, 'buttonCheck');
    checkElemDOM(buttonMinus, 'buttonMinus');

    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_active");
    buttonMinus.disabled = false;
    buttonMinus.classList.add("button_active");
    buttonMinus.parentElement?.classList.add("question__head-container_edit");
    const collectionRadios = document.querySelectorAll('input');
    const radios = Array.from(collectionRadios).filter(rad => rad.name === buttonCheck.id && rad.type === "radio");
    if (radios.length !== colVar) { throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!"); }
    radios.forEach((radio) => {
        radio.disabled = false;
        radio.parentElement?.classList.add("answer__wrapper_edit");
        radio.classList.add("answer_edit");
    });
    const siblings = buttonMinus.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет'); }
    const parentTextarea = Array.from(siblings).find(el => el instanceof HTMLHeadingElement) as HTMLHeadingElement | undefined;
    if (parentTextarea) {
        const textArea = Array.from(parentTextarea.children).find(child => child.tagName === 'TEXTAREA') as HTMLTextAreaElement;
        textArea.disabled = false;
    }
}
export function setAnswer(buttonEdit: HTMLButtonElement) {
    checkElemDOM(buttonEdit, 'buttonEdit');
    buttonEdit.disabled = false;
    buttonEdit.classList.add("button_active");
    const siblings = buttonEdit.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет'); }
    const inputArea = Array.from(siblings).find(el => el instanceof HTMLInputElement) as HTMLInputElement;
    inputArea.disabled = true;
    inputArea.parentElement?.classList.remove("question__variants-wrapper_edit");
    const questionId = Number(buttonEdit.id);
    const content = inputArea.value;
    const answerId = Number(inputArea.id);
    //api(Query.PUT, Endpoint.editVariant, questionId, answerId, content);
    updateVariantApi(questionId, answerId, content);
}
export function setQuestion(buttonEdit: HTMLButtonElement, buttonMinus: HTMLButtonElement) {
    checkElemDOM(buttonEdit, 'buttonEdit');
    checkElemDOM(buttonMinus, 'buttonMinus');

    buttonEdit.disabled = false;
    buttonEdit.classList.add("button_active");
    buttonMinus.disabled = true;
    buttonMinus.classList.remove("button_active");
    buttonMinus.parentElement?.classList.remove("question__head-container_edit");
    const collectionRadios = document.querySelectorAll('input');
    const radios = Array.from(collectionRadios).filter(rad => rad.name === buttonEdit.id && rad.type === "radio");
    if (radios.length !== colVar) { throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!"); }
    let answerId: number = 0;
    radios.forEach((radio, index) => {
        radio.disabled = true;
        radio.parentElement?.classList.remove("answer__wrapper_edit");
        radio.classList.remove("answer_edit");
        if (radio.checked === true) { answerId = index + 1; }
    });
    const siblings = buttonMinus.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет'); }
    const parentTextarea = Array.from(siblings).find(el => el instanceof HTMLHeadingElement) as HTMLHeadingElement | undefined;
    if (!parentTextarea) { throw new Error("Компонент для формулировки вопроса не найден"); }
    const textArea = Array.from(parentTextarea.children).find(child => child.tagName === 'TEXTAREA') as HTMLTextAreaElement;
    textArea.disabled = true;
    const questionId = Number(buttonEdit.id);
    const content = textArea.value;
    //api(Query.PATCH, Endpoint.editQuestion, questionId, content, answerId);
    updateQuestionApi(questionId, content, answerId);
}
export function createQuestion() {
    newQuestionForm();
    const submitButton = checkElemDOM<HTMLButtonElement>(document.querySelector('button[type="submit"]'), 'button[type="submit"]');
    submitButton.addEventListener("click", async () => {
        const newQuestion = {
            question: "Новый вопрос",
            answers: [
                { id: 1, value: "" },
                { id: 2, value: "" },
                { id: 3, value: "" },
                { id: 4, value: "" }
            ]
        };
        newQuestion.answers.forEach((element, index) => {
            const textVariant = checkElemDOM(document.getElementById(String(-(index + 1))), `${String(-(index + 1))}`) as HTMLInputElement;
            element.value = textVariant.value;
        });
        const text = checkElemDOM(document.getElementById("0"), '0') as HTMLTextAreaElement;
        newQuestion.question = text.value;
        const collectionRadios = document.querySelectorAll('input');
        const radios = Array.from(collectionRadios).filter(rad => rad.name === "*" && rad.type === "radio");
        if (radios.length !== colVar) { throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!"); }
        let answerId: number = 0;
        radios.forEach((radio, index) => {
            if (radio.checked === true) { answerId = index + 1; }
        });
        if (!newQuestion.question.trim()) {
            alert('Введите вопрос!');
            return;
        }
        newQuestion.answers.forEach((element, index) => {
            if (!element.value.trim()) {
                alert(`Вариант ответа №${index + 1} пуст!`);
                return;
            }
        });
        if (answerId === 0) {
            alert('Укажите верный ответ!');
            return;
        }
        //api(Query.POST, Endpoint.addQuestion, newQuestion.question, newQuestion.answers, answerId);
        submitButton.classList.remove("submit_active");
        submitButton.disabled = true;

        await createQuestionApi(newQuestion.question, newQuestion.answers, answerId);
        console.log("Запись в БД есть");
        const mainEl = checkElemDOM(document.querySelector('main'), 'main');
        mainEl.innerHTML = "";
        createMain();
        await loadQuiz();
        // location.reload();

        // ⚠️ location.reload() - не лучшая практика. Пользователь теряет состояние страницы.
        // 💡 Лучше обновить DOM: получить ответ от api и добавить новый вопрос в DOM
        // ⚠️ Магическое число 1000мс - почему именно секунда? А если сервер медленный?
        //setTimeout(() => location.reload(), 1000);
    });
}
export async function deleteQuestion(deleteId: string) {
    const questionId = Number(deleteId);
    const divElements = document.querySelectorAll(`div[id="${questionId}"]`);
    divElements.forEach((element) => {
        element.classList.add("delete");
    });
    const buttonElements = document.querySelectorAll(`button[id="${questionId}"]`);
    buttonElements.forEach((element) => {
        element.classList.add("delete");
    });
    const inputElements = document.querySelectorAll(`input[id="${questionId}"]`);
    inputElements.forEach((element) => {
        const input = element as HTMLInputElement;
        if (input.type === "radio") {
            input.parentElement?.classList.add("delete");
            input.disabled = true;
        }
    });
    //api(Query.DELETE, Endpoint.delQuestion, questionId);
    await deleteQuestionApi(questionId);
    console.log("Запись удалена");
    const mainEl = checkElemDOM(document.querySelector('main'), 'main');
    mainEl.innerHTML = "";
    createMain();
    await loadQuiz();
    // ⚠️ Аналогично - лучше убрать элементы из DOM вместо reload
    //setTimeout(() => location.reload(), 1000);
}