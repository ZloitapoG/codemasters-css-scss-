import type { IQuestions } from "../../quiz/src/modules/types";

export function checkElemDOM(selector: HTMLElement | null){
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    if(selector instanceof HTMLDivElement){const El = selector as HTMLDivElement; return El;}
    if(selector instanceof HTMLHeadingElement){const El = selector as HTMLHeadingElement; return El;}
    if(selector instanceof HTMLButtonElement){const El = selector as HTMLButtonElement; return El;}
    if(selector instanceof HTMLSpanElement){const El = selector as HTMLSpanElement; return El;}
    else{throw new Error(`${selector} отновится к другим элементам DOM`);}
}
export function createMain(){
    const main = document.querySelector('main') as HTMLElement;
    const h1El = document.createElement("h1");
    h1El.className = "title";
    h1El.textContent = "Вопросы на знание JavaScript";
    main.append(h1El);

    const questionsTitleDiv = document.createElement("div");
    questionsTitleDiv.className = "question__title";
    questionsTitleDiv.id = "idTitle";
    main.append(questionsTitleDiv);

    const questionsItemDiv = document.createElement("div");
    questionsItemDiv.className = "question";
    questionsItemDiv.id = "id-question";
    main.append(questionsItemDiv);
}
export function createQuestionsCount(quiz:IQuestions[]){
    const titleEl = checkElemDOM(document.getElementById("idTitle"));
    const titleTextareaEl = document.createElement("div");
    titleTextareaEl.innerHTML = `Загружено вопросов: <span>${quiz.length}</span>`;

    const buttonPlus = document.createElement("button");
    buttonPlus.className = "button button_actve";
    buttonPlus.type = "button";
    buttonPlus.innerHTML = '<i class="fa-regular fa-square-plus">';

    titleEl.append(titleTextareaEl);
    titleEl.append(buttonPlus);
}