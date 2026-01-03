import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";

export function checkElemDOM(selector: HTMLElement | null) {
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    if (selector instanceof HTMLDivElement) { const El = selector as HTMLDivElement; return El; }
    if (selector instanceof HTMLHeadingElement) { const El = selector as HTMLHeadingElement; return El; }
    if (selector instanceof HTMLButtonElement) { const El = selector as HTMLButtonElement; return El; }
    if (selector instanceof HTMLSpanElement) { const El = selector as HTMLSpanElement; return El; }
    else { throw new Error(`${selector} отновится к другим элементам DOM`); }
}
export function createMain() {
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
export function createQuestionsCount(quiz: IQuestions[]) {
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
export function readingQuestions(quiz: IQuestions[]) {
    const questionEl = checkElemDOM(document.getElementById("id-question"));
    quiz.forEach((question) => {
        const questionHeadContainer = document.createElement("div");
        questionHeadContainer.className = "question__head-container";
        questionEl.append(questionHeadContainer);

        const questionHead = document.createElement("h2");
        questionHead.className = "question__head";
        questionHead.innerHTML = `<span>${question.number}</span>`;
        questionHeadContainer.append(questionHead);

        const questionValue = document.createElement("div");
        questionValue.textContent = question.question; // innerHTML конфликтует с "<>" в вопросе.
        questionHead.append(questionValue);

        const buttonEdit = document.createElement("button");
        buttonEdit.className = "button button_actve";
        buttonEdit.type = "button";
        buttonEdit.disabled = true
        buttonEdit.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';
        questionHeadContainer.append(buttonEdit);

        const buttonMinus = document.createElement("button");
        buttonMinus.className = "button";
        buttonMinus.type = "button";
        buttonMinus.disabled = true
        buttonMinus.innerHTML = '<i class="fa-regular fa-square-minus"></i>';
        questionHeadContainer.append(buttonMinus);

        const buttonCheck = document.createElement("button");
        buttonCheck.className = "button";
        buttonCheck.type = "button";
        buttonCheck.disabled = true
        buttonCheck.innerHTML = '<i class="fa-regular fa-square-check"></i>';
        questionHeadContainer.append(buttonCheck);

        question.answers.forEach((element) => {
            const questionVariantsWrapper = document.createElement("div");
            questionVariantsWrapper.classList = "question__variants-wrapper";
            questionEl.append(questionVariantsWrapper);

            const questionVariant = document.createElement("input");
            questionVariant.classList = "question__variants";
            questionVariant.type = "text";
            questionVariant.disabled = true;
            questionVariant.value = element.value; // value так как исправить вариант ответа возможно потребуется немного.
            questionVariantsWrapper.append(questionVariant);
            questionVariantsWrapper.append(buttonEdit.cloneNode(true));
            questionVariantsWrapper.append(buttonCheck.cloneNode(true));

            const answerWrapper = document.createElement("div");
            answerWrapper.classList = "answer__wrapper";
            questionVariantsWrapper.append(answerWrapper);

            const answerEl = document.createElement("input");
            answerEl.classList = "answer";
            answerEl.type = "radio";
            answerEl.disabled = true;
            answerEl.name = String(question.id);
            answerWrapper.append(answerEl);
        })
    });
}
export function answerVisible(correctAnswers:IUserAnswers[]){
    const colVar:number = 4;
    correctAnswers.forEach((answer)=>{
            const elements = document.getElementsByName(String(answer.questionId));
            if(elements.length!==colVar){
                throw new Error(`Возможна ошибка в индексации ответов! Не верное количество вариантов ответов`);
            }
            if(!elements){
                throw new Error(`Ошибка при инициализации варинатов ответов для текущего вопроса`);
            }
            const correct = elements[answer.answerId-1] as HTMLInputElement;
            correct.checked = true;
        })
}