import { checkElemDOM } from "./utils";
import { colVar } from "./viki";
import { patchQuestion, putVarAnswer, putNewQuestion, deleteDelQuestion } from "./api";
import { newQuestionForm } from "./domModules";

export function editingAnswer(buttonCheck: HTMLButtonElement) {
    checkElemDOM(buttonCheck);
    buttonCheck.disabled = false;
    buttonCheck.classList.add("button_active");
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
    buttonCheck.classList.add("button_active");
    buttonMinus.disabled = false;
    buttonMinus.classList.add("button_active");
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
    buttonEdit.classList.add("button_active");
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
    putVarAnswer(questionId, answerId, content);
}
export function setQuestion(buttonEdit: HTMLButtonElement, buttonMinus: HTMLButtonElement) {
    checkElemDOM(buttonEdit);
    checkElemDOM(buttonMinus);

    buttonEdit.disabled = false;
    buttonEdit.classList.add("button_active");
    buttonMinus.disabled = true;
    buttonMinus.classList.remove("button_active");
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
    newQuestionForm();
    const submitButton = checkElemDOM<HTMLButtonElement>(document.querySelector('button[type="submit"]'));
    submitButton.addEventListener("click", () => {
        let newQuestion = {
            question: "Новый вопрос",
            answers: [
                { id: 1, value: "" },
                { id: 2, value: "" },
                { id: 3, value: "" },
                { id: 4, value: "" }
            ]
        };
        newQuestion.answers.forEach((element, index) => {
            const textVariant = checkElemDOM(document.getElementById(String(-(index + 1)))) as HTMLInputElement;
            element.value = textVariant.value;
        });
        const text = checkElemDOM(document.getElementById("0")) as HTMLTextAreaElement;
        newQuestion.question = text.value;
        const collectionRadios = document.querySelectorAll('input');
        const radios = Array.from(collectionRadios).filter(rad => rad.name === "*" && rad.type === "radio");
        if (radios.length !== colVar) { throw new Error("Количество радиокнопок не совпадает с количеством варинатов ответов!") }
        let bingo: number = 0;
        radios.forEach((radio, index) => {
            if (radio.checked === true) { bingo = index + 1 }
        })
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
        if (bingo === 0) {
            alert('Укажите верный ответ!');
            return;
        }
        putNewQuestion(newQuestion.question, newQuestion.answers, bingo);
        submitButton.disabled = true;
        setTimeout(() => location.reload(), 1000);
    })

}
export function deleteQuestion(deleteId: string) {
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
    deleteDelQuestion(questionId);
    setTimeout(() => location.reload(), 1000);
}