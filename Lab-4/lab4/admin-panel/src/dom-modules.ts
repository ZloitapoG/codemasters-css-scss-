/*
  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, но лучше поправить
  ✅ - Хорошо сделано
  💡 - Подсказка
*/
// ⚠️ IUserAnswers не используется
// ❌ Название JS/ts файлов в kebab-case
import type { ICorrectAnswer, IQuestions } from "../../shared/types";
import { checkElemDOM } from "./utils";
import { icons, colVar, actions } from "./viki";
export function createMain() {
    // ❌ Небезопасное приведение типов. Если main не найден - получишь null, и код упадет.
    // Должно быть: const main = document.querySelector('main');
    //              if (!main) throw new Error('main не найден');
    let main = document.querySelector('main');
    if (!main) {
        //throw new Error("main не найден"); <- тест не проходит
        main = document.createElement('main');
        document.body.appendChild(main);
    }
    const mainEl = checkElemDOM(main, 'main');
    const h1El = document.createElement("h1");
    h1El.className = "title";
    h1El.textContent = "Вопросы на знание JavaScript";
    mainEl.append(h1El);

    const questionsTitleDiv = document.createElement("div");
    questionsTitleDiv.className = "question__title";
    questionsTitleDiv.id = "idTitle";
    mainEl.append(questionsTitleDiv);

    const questionsItemDiv = document.createElement("div");
    questionsItemDiv.className = "question";
    questionsItemDiv.id = "id-question";
    mainEl.append(questionsItemDiv);
}
export function createQuestionsCount(quiz: IQuestions[]) {
    const titleEl = checkElemDOM(document.getElementById("idTitle"), 'idTitle');
    const titleTextareaEl = document.createElement("div");
    titleTextareaEl.innerHTML = `Загружено вопросов: <span>${quiz.length}</span>`;

    const buttonPlus = document.createElement("button");
    buttonPlus.className = "button button_active";
    buttonPlus.type = "button";
    buttonPlus.title = "Добавить вопрос";
    buttonPlus.innerHTML = icons.innerPlus;
    buttonPlus.dataset.action = actions.add;
    titleEl.append(titleTextareaEl);
    titleEl.append(buttonPlus);
}
export function readingQuestions(quiz: IQuestions[]) {
    const questionEl = checkElemDOM(document.getElementById("id-question"), 'id-question');
    quiz.forEach((question) => {
        const questionHeadContainer = document.createElement("div");
        questionHeadContainer.className = "question__head-container";
        questionHeadContainer.id = String(question.id);
        questionEl.append(questionHeadContainer);

        const questionHead = document.createElement("h2");
        questionHead.className = "question__head";
        questionHead.innerHTML = `<span>${question.number}</span>`;
        questionHeadContainer.append(questionHead);

        const questionValue = document.createElement("textarea");
        questionValue.value = question.question; // innerHTML конфликтует с "<>" в вопросе.
        questionValue.className = "question__value";
        questionValue.disabled = true;
        questionHead.append(questionValue);

        const buttonEdit = document.createElement("button");
        buttonEdit.className = "button button_active";
        buttonEdit.type = "button";
        buttonEdit.title = "Редактировать";
        buttonEdit.id = String(question.id);
        buttonEdit.innerHTML = icons.innerEdit;
        buttonEdit.dataset.action = actions.edit;
        questionHeadContainer.append(buttonEdit);

        const buttonMinus = document.createElement("button");
        buttonMinus.className = "button";
        buttonMinus.type = "button";
        buttonMinus.disabled = true;
        buttonMinus.id = String(question.id);
        buttonMinus.title = "Удалить вопрос";
        buttonMinus.innerHTML = icons.innerMinus;
        buttonMinus.dataset.action = actions.del;
        questionHeadContainer.append(buttonMinus);

        const buttonCheck = document.createElement("button");
        buttonCheck.className = "button";
        buttonCheck.type = "button";
        buttonCheck.disabled = true;
        buttonCheck.title = "Сохранить изменения";
        buttonCheck.id = String(question.id);
        buttonCheck.innerHTML = icons.innerCheck;
        buttonCheck.dataset.action = actions.check;
        questionHeadContainer.append(buttonCheck);

        question.answers.forEach((element) => {
            const questionVariantsWrapper = document.createElement("div");
            questionVariantsWrapper.className = "question__variants-wrapper";
            questionVariantsWrapper.id = String(question.id);
            questionEl.append(questionVariantsWrapper);

            const questionVariant = document.createElement("input");
            questionVariant.className = "question__variants";
            questionVariant.type = "text";
            questionVariant.disabled = true;
            questionVariant.id = String(element.id);
            questionVariant.value = element.value; // value так как исправить вариант ответа возможно потребуется немного.
            questionVariantsWrapper.append(questionVariant);
            questionVariantsWrapper.append(buttonEdit.cloneNode(true));
            questionVariantsWrapper.append(buttonCheck.cloneNode(true));

            const answerWrapper = document.createElement("div");
            answerWrapper.className = "answer__wrapper";
            questionVariantsWrapper.append(answerWrapper);

            const answerEl = document.createElement("input");
            answerEl.className = "answer";
            answerEl.type = "radio";
            answerEl.disabled = true;
            answerEl.id = String(question.id);
            answerEl.title = "Ответ верен или нет";
            answerEl.name = String(question.id);
            answerWrapper.append(answerEl);
        });
    });
}
export function answerVisible(correctAnswers: ICorrectAnswer[]) {
    correctAnswers.forEach((answer) => {
        const elements = document.getElementsByName(String(answer.questionId));
        if (elements.length !== colVar) {
            throw new Error(`Возможна ошибка в индексации ответов! Не верное количество вариантов ответов`);
        }
        if (!elements) {
            throw new Error(`Ошибка при инициализации варинатов ответов для текущего вопроса`);
        }
        const correct = elements[answer.answerId - 1] as HTMLInputElement;
        correct.checked = true;
    });
}
export function newQuestionForm() {
    const questionEl = checkElemDOM(document.getElementById("id-question"), 'id-question');
    const questionHeadContainer = document.createElement("div");
    questionHeadContainer.className = "question__head-container question__head-container_edit";
    questionEl.append(questionHeadContainer);

    const questionHead = document.createElement("h2");
    questionHead.className = "question__head";
    questionHead.innerHTML = `<span> * </span>`;
    questionHeadContainer.append(questionHead);

    const questionValue = document.createElement("textarea");
    questionValue.className = "question__value ";
    questionValue.id = String(0);
    questionValue.placeholder = "Наберите вопрос и укажите верный ответ ->>>";
    questionHead.append(questionValue);

    for (let i = 0; i < colVar; i++) {
        const questionVariantsWrapper = document.createElement("div");
        questionVariantsWrapper.className = "question__variants-wrapper question__variants-wrapper_edit";
        questionEl.append(questionVariantsWrapper);

        const questionVariant = document.createElement("input");
        questionVariant.className = "question__variants";
        questionVariant.type = "text";
        questionVariant.id = String((i + 1) * (-1));
        questionVariant.placeholder = `Наберите вариант ответа № ${questionVariant.id}`;
        questionVariantsWrapper.append(questionVariant);

        const answerWrapper = document.createElement("div");
        answerWrapper.className = "answer__wrapper answer__wrapper_edit";
        questionVariantsWrapper.append(answerWrapper);

        const answerEl = document.createElement("input");
        answerEl.className = "answer answer_edit";
        answerEl.type = "radio";
        answerEl.title = "Ответ верен или нет";
        answerEl.name = "*";
        answerWrapper.append(answerEl);
    }
    const subButton = document.createElement("button");
    subButton.className = "submit submit_active";
    subButton.type = "submit";
    subButton.title = "Сохранить новый вопрос";
    subButton.textContent = "Submit";
    questionEl.append(subButton);
    questionEl.scrollTo({
        top: questionEl.scrollHeight,
        behavior: 'smooth'
    });
}