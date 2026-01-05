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
    const collectionRadios = document.querySelectorAll('input');
    const radios = Array.from(collectionRadios).filter(rad => rad.name === buttonCheck.id && rad.type === "radio");
    if(radios.length!==colVar){throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!")}
    radios.forEach((radio)=>{
        radio.disabled=false;
        radio.parentElement?.classList.add("answer__wrapper_edit");
        radio.classList.add("answer_edit");
    })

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