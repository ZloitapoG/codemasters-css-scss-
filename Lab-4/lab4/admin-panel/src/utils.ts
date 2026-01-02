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
    main.append(questionsTitleDiv);

    const questionsItemDiv = document.createElement("div");
    questionsItemDiv.className = "question";
    main.append(questionsItemDiv);
}