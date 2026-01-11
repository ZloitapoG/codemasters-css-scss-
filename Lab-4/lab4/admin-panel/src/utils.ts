import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
import { icons, colVar } from "./viki";
import { editingAnswer, createQuestion, deleteQuestion, editingQuestion, setAnswer, setQuestion } from "./events";
export function checkElemDOM<T extends HTMLElement>(selector: T | null): T {
    if (selector === null) { throw new Error(`Не найден элемент DOM ${selector}`); }
    return selector;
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
                button.classList.remove("button_active");
                editingQuestion(firstButton, secondButton)
            })
        }
        else {
            button.addEventListener("click", () => {
                button.disabled = true;
                button.classList.remove("button_active");
                editingAnswer(firstButton)
            })
        }
    })
}

export function setInitListenerCheck(buttons: HTMLButtonElement[]) {
    buttons.forEach((button) => {
        const siblings = button.parentElement?.children;
        if (!siblings) { throw new Error('соседей у кнопки нет') }
        const firstButton = Array.from(siblings).find(el => el.innerHTML.includes(icons.innerEdit)) as HTMLButtonElement;
        if (!firstButton) { throw new Error("не правильная структура страницы, check кнопка должна быть") }
        const secondButton = Array.from(siblings).find(el => el.innerHTML.includes(icons.innerMinus)) as HTMLButtonElement | undefined;
        if (secondButton) {
            button.addEventListener("click", () => {
                button.disabled = false;
                button.classList.remove("button_active");
                setQuestion(firstButton, secondButton)
            })
        }
        else {
            button.addEventListener("click", () => {
                button.disabled = false;
                button.classList.remove("button_active");
                setAnswer(firstButton);
            })
        }
    })
}
export function setInitListenerMinus(buttons: HTMLButtonElement[]) {
    buttons.forEach((button => {
        button.addEventListener("click", () => deleteQuestion(button.id));
    }))
}
export function setInitListenerPlus(buttons: HTMLButtonElement[]) {
    buttons.forEach((button => {
        button.addEventListener("click", () => {
            button.disabled = true;
            button.classList.remove("button_active");
            createQuestion();
        })
    }))
}