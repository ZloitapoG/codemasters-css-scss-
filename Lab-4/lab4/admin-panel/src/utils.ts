import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
import { icons, colVar } from "./viki";
export function checkElemDOM<T extends HTMLElement>(selector: T | null): T {
    if (selector === null) { throw new Error(`Не найден элемент DOM ${selector}`); }
    return selector;
}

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
    if(parentTextarea)
    {
        const textArea = Array.from(parentTextarea.children).find(child => child.tagName === 'TEXTAREA') as HTMLTextAreaElement;
        textArea.disabled = false;
    }

}
export function setInitListenerEdit(buttons: HTMLButtonElement[]) {
    buttons.forEach((button) => {
        const siblings = button.parentElement?.children;
        if (!siblings) { throw new Error('соседей у кнопки нет') }
        const firstButton = Array.from(siblings).find(el => el.innerHTML.includes(icons.innerCheck)) as HTMLButtonElement;
        if (!firstButton) { throw new Error("не правильная структура страницы, check кнопка должна быть") }
        const secondButton = Array.from(siblings).find(el => el.innerHTML.includes(icons.innerMinus)) as HTMLButtonElement | undefined;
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
}
//-----------------------------------------------------------------------------------------------
export function setAnswer(buttonEdit: HTMLButtonElement) {
    checkElemDOM(buttonEdit);
    buttonEdit.disabled = false;
    buttonEdit.classList.add("button_actve");
    const siblings = buttonEdit.parentElement?.children;
    if (!siblings) { throw new Error('соседей у кнопки нет') }
    const inputArea = Array.from(siblings).find(el => el instanceof HTMLInputElement) as HTMLInputElement;
    inputArea.disabled = true;
    inputArea.parentElement?.classList.remove("question__variants-wrapper_edit");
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
    radios.forEach((radio) => {
        radio.disabled = true;
        radio.parentElement?.classList.remove("answer__wrapper_edit");
        radio.classList.remove("answer_edit");
    })
    const siblings = buttonMinus.parentElement?.children;
     if (!siblings) { throw new Error('соседей у кнопки нет') }
    const parentTextarea = Array.from(siblings).find(el => el instanceof HTMLHeadingElement) as HTMLHeadingElement | undefined;
    if(parentTextarea)
    {
        const textArea = Array.from(parentTextarea.children).find(child => child.tagName === 'TEXTAREA') as HTMLTextAreaElement;
        textArea.disabled = true;
    }

}