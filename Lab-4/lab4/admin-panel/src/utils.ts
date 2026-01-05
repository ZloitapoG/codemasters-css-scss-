import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";

export function checkElemDOM<T extends HTMLElement>(selector: T | null):T {
    if (selector === null) 
    { throw new Error(`Не найден элемент DOM ${selector}`); }
    return selector;
}

export function editingAnswer(buttonCheck:HTMLButtonElement){
    checkElemDOM(buttonCheck);
    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_actve");
}

export function editingQuestion(buttonCheck:HTMLButtonElement, buttonMinus:HTMLButtonElement){
    checkElemDOM(buttonCheck);
    checkElemDOM(buttonMinus);
   //ищем радиокнопки
   console.log("Клик на кнопку вопроса");
    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_actve");
    buttonMinus.disabled = false;
    buttonMinus.classList.add("button_actve");
}