import { getQuizData } from "./api";
import { createMain, createQuestionsCount, checkElemDOM } from "./utils"
import type { IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
require('./input.css');
//let quizQuestions: IQuestions[];
console.log('Admin panel loaded');
createMain();
document.addEventListener("DOMContentLoaded", async function () {
    try {
        const questions: IQuestions[] = await getQuizData();
        createQuestionsCount(questions);
        const questionEl = checkElemDOM(document.getElementById("id-question"));

        //ф-я отрисовки всех вопросов квиза readingQuestions(questions, length);
        questions.forEach((question) => {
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
                answerEl.name = question.question;
                answerWrapper.append(answerEl);
            })

        });
    } catch {
        throw new Error(`Элемент не идентифицирован`);
    }
});