import { checkElemDOM } from "./utils";
import { colVar } from "./viki";
import { patchQuestion, patchVarAnswer } from "./api";

export function editingAnswer(buttonCheck: HTMLButtonElement) {
    checkElemDOM(buttonCheck);
    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_actve");
    const siblings = buttonCheck.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет') }
    const inputArea = Array.from(siblings).find(el => el instanceof HTMLInputElement) as HTMLInputElement;
    inputArea.disabled = false;
    inputArea.parentElement?.classList.add("question__variants-wrapper_edit");
}

export function editingQuestion(buttonCheck: HTMLButtonElement, buttonMinus: HTMLButtonElement) {
    checkElemDOM(buttonCheck);
    checkElemDOM(buttonMinus);

    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_actve");
    buttonMinus.disabled = false;
    buttonMinus.classList.add("button_actve");
    buttonMinus.parentElement?.classList.add("question__head-container_edit");
    const collectionRadios = document.querySelectorAll('input');
    const radios = Array.from(collectionRadios).filter(rad => rad.name === buttonCheck.id && rad.type === "radio");
    if (radios.length !== colVar) { throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!") }
    radios.forEach((radio) => {
        radio.disabled = false;
        radio.parentElement?.classList.add("answer__wrapper_edit");
        radio.classList.add("answer_edit");
    });
    const siblings = buttonMinus.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет') }
    const parentTextarea = Array.from(siblings).find(el => el instanceof HTMLHeadingElement) as HTMLHeadingElement | undefined;
    if (parentTextarea) {
        const textArea = Array.from(parentTextarea.children).find(child => child.tagName === 'TEXTAREA') as HTMLTextAreaElement;
        textArea.disabled = false;
    }

}
export function setAnswer(buttonEdit: HTMLButtonElement) {
    checkElemDOM(buttonEdit);
    buttonEdit.disabled = false;
    buttonEdit.classList.add("button_actve");
    const siblings = buttonEdit.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет') }
    const inputArea = Array.from(siblings).find(el => el instanceof HTMLInputElement) as HTMLInputElement;
    inputArea.disabled = true;
    inputArea.parentElement?.classList.remove("question__variants-wrapper_edit");
    const questionId = Number(buttonEdit.id);
    const content = inputArea.value;
    const answerId = Number(inputArea.id);
    console.log(questionId);
    console.log(content);
    console.log(answerId);
    patchVarAnswer(questionId, answerId, content);
}
export function setQuestion(buttonEdit: HTMLButtonElement, buttonMinus: HTMLButtonElement) {
    checkElemDOM(buttonEdit);
    checkElemDOM(buttonMinus);

    buttonEdit.disabled = false;
    buttonEdit.classList.add("button_actve");
    buttonMinus.disabled = true;
    buttonMinus.classList.remove("button_actve");
    buttonMinus.parentElement?.classList.remove("question__head-container_edit");
    const collectionRadios = document.querySelectorAll('input');
    const radios = Array.from(collectionRadios).filter(rad => rad.name === buttonEdit.id && rad.type === "radio");
    if (radios.length !== colVar) { throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!") }
    let bingo: number = 0;
    radios.forEach((radio, index) => {
        radio.disabled = true;
        radio.parentElement?.classList.remove("answer__wrapper_edit");
        radio.classList.remove("answer_edit");
        if (radio.checked === true) { bingo = index + 1 }
    })
    const siblings = buttonMinus.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет') }
    const parentTextarea = Array.from(siblings).find(el => el instanceof HTMLHeadingElement) as HTMLHeadingElement | undefined;
    if (!parentTextarea) { throw new Error("Компонент для формулировки вопроса не найден") }
    const textArea = Array.from(parentTextarea.children).find(child => child.tagName === 'TEXTAREA') as HTMLTextAreaElement;
    textArea.disabled = true;
    console.log(Number(buttonEdit.id));
    console.log(textArea.value);
    console.log(bingo);
    const questionId = Number(buttonEdit.id);
    const content = textArea.value;
    patchQuestion(questionId, content, bingo);
}
export function createQuestion() {
    console.log("Отрисовка компонентов для заполнения, отправка в БД, обновить страницу");
}
export function deleteQuestion() {
    console.log("Delete запрос, поменять цвет удаляемого. удалить в БД. добавить кнопку обновить");
}