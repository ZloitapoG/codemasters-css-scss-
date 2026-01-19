import { checkAnswer, getResult } from "./modules/api";
import { getRandomMessage, clearButton, checkElemDOM } from "./modules/utils";
import { Move, startEnd, wrongMessage, correctMessage } from "./modules/moveMessage";
import type { IQuestions, IUserAnswers } from "../../shared/types";
import { getQuizData } from "../../shared/shared";
require('./styles/input.css');
let quizQuestions: IQuestions[];
let quizMoveButton: HTMLButtonElement;
let indexQuestions = 0;
let answers: IUserAnswers[] = [];
let currentAnswer: IUserAnswers;
document.addEventListener("DOMContentLoaded", async function () {
  try {
    const questions = await getQuizData();
    quizQuestions = questions;

    const messageEl = checkElemDOM(document.querySelector(".message"));
    const quizWindowEl = checkElemDOM(document.getElementById("quizWindow"));
    const moveButton: HTMLButtonElement = document.createElement("button");

    moveButton.className = "button button_next";
    moveButton.type = "button";
    moveButton.textContent = Move.Start;
    moveButton.addEventListener("click", preQuiz);
    quizWindowEl.append(moveButton);
    quizMoveButton = moveButton;
    messageEl.textContent = startEnd.Start;

  } catch {
    const messageEl = checkElemDOM(document.querySelector(".message"));
    messageEl.textContent = startEnd.ErrorUPQuestions;
  }
});

async function preQuiz() {
  const quizVariantsEl = checkElemDOM(document.getElementById("quizVariants"));
  const messageEl = checkElemDOM(document.querySelector(".message"));
  const quizWindowEl = checkElemDOM(document.getElementById("quizWindow"));
  try {
    quizQuestions = await getQuizData();
    quizWindowEl.classList.add("beehive__quiz-window_start");
    quizVariantsEl.classList.remove("variants-container_result");
    quizMoveButton.textContent = Move.Answer;
    quizMoveButton.disabled = true;
    messageEl.textContent = startEnd.Start;
    quizVariantsEl.textContent = "";
    answers = [];
    startQuiz();
  } catch {
    const messageEl = checkElemDOM(document.querySelector(".message"));
    messageEl.textContent = startEnd.ErrorUPQuestions;
  }
}

function reStart() {
  const quizVariantsEl = checkElemDOM(document.getElementById("quizVariants"));
  const questionTextEl = checkElemDOM(document.getElementById("questionText"));

  quizMoveButton = clearButton(quizMoveButton);
  quizMoveButton.textContent = Move.Start;
  questionTextEl.innerHTML = '<span id="number" ></span>';
  quizVariantsEl.textContent = "Попробовать еще раз?";
  quizMoveButton.addEventListener("click", () => preQuiz());
}

function startQuiz() {
  indexQuestions = 0;
  quizMoveButton = clearButton(quizMoveButton);
  quizMoveButton.addEventListener("click", nextQuestion);
  showQuestions(indexQuestions);
}

function showQuestions(index: number) {
  const numberEl = checkElemDOM(document.getElementById("number"));
  const questionTextEl = checkElemDOM(document.getElementById("questionText"));
  const quizVariantsEl = checkElemDOM(document.getElementById("quizVariants"));
  const ghostEl = quizQuestions[index];
  if (ghostEl === undefined) {
    throw new Error(`Вышли за границы массива вопросов квиза`);
  }
  if (!quizQuestions[index]) { throw new Error(`Элемент ${quizQuestions[index]} не идентифицирован`); }
  numberEl.append(quizQuestions[index].number);
  questionTextEl.append(quizQuestions[index].question);

  quizQuestions[index].answers.forEach((answerObj) => {
    const answerButton = document.createElement("button");
    answerButton.type = "button";
    answerButton.id = String(answerObj.id);
    answerButton.classList.add("button");
    answerButton.textContent = answerObj.value;
    answerButton.addEventListener("click", () => {
      currentAnswer = { questionId: index + 1, answerId: Number(answerButton.id) };
      analyzeAnswer(currentAnswer);

    });
    quizVariantsEl.append(answerButton);
  }
  );
}

async function nextQuestion() {
  const quizVariantsEl = checkElemDOM(document.getElementById("quizVariants"));
  const questionTextEl = checkElemDOM(document.getElementById("questionText"));
  const messageEl = checkElemDOM(document.querySelector(".message"));

  indexQuestions++;
  if (indexQuestions >= quizQuestions.length) {
    quizMoveButton.disabled = false;
    const result = await getResult(answers);
    quizMoveButton.textContent = Move.Finish;
    quizMoveButton = clearButton(quizMoveButton);
    quizVariantsEl.classList.add("variants-container_result");
    questionTextEl.innerHTML =
      "<div>Квиз подошел к концу, твой результат:</div>";
    quizVariantsEl.innerHTML = `<div>Из ${quizQuestions.length} вопросов ты ответил на ${result}, поздравляем!</div>`;
    messageEl.textContent = startEnd.Finish;
    quizMoveButton.addEventListener("click", () => reStart());
  } else {
    quizMoveButton.disabled = true;
    quizMoveButton.textContent = Move.Answer;
    questionTextEl.innerHTML = '<span id="number" ></span>';
    quizVariantsEl.textContent = "";
    showQuestions(indexQuestions);
  }
}
function analyzeAnswer(currentAnswer: IUserAnswers) {
  const questionId: number = currentAnswer.questionId;
  const numberOfAnswer: number = currentAnswer.answerId;
  const numberOfAnswerEl = checkElemDOM(document.getElementById(String(numberOfAnswer)));
  const messageEl = checkElemDOM(document.querySelector(".message"));
  quizMoveButton = clearButton(quizMoveButton);

  document.querySelectorAll("button[id]").forEach(
    (btn) => btn.classList.remove("button_check")
  );
  numberOfAnswerEl.classList.add("button_check");
  quizMoveButton.disabled = false;

  quizMoveButton.addEventListener("click", async function colorAnswer() {
    const buttonsEl = document.querySelectorAll("button[id]");
    buttonsEl.forEach((btn) => ((btn as HTMLButtonElement).disabled = true));
    try {
      currentAnswer = { questionId: questionId, answerId: numberOfAnswer };
      const result = await checkAnswer(currentAnswer);
      answers.push({ questionId: questionId, answerId: numberOfAnswer });
      if (result.isCorrect) {
        numberOfAnswerEl.classList.remove("button_check");
        numberOfAnswerEl.classList.add("button_correct");
        messageEl.textContent = getRandomMessage(correctMessage);

      } else {
        const correctAnswer = result.correctAnswer;
        const correctAnswerEl = checkElemDOM(document.getElementById(correctAnswer));

        numberOfAnswerEl.classList.remove("button_check");
        numberOfAnswerEl.classList.add("button_wrong");
        correctAnswerEl.classList.add("button_correct");
        messageEl.textContent = getRandomMessage(wrongMessage);
      }
    } catch {
      messageEl.textContent = startEnd.NotFoundQuestion;
    }
    quizMoveButton = clearButton(quizMoveButton);
    quizMoveButton.addEventListener("click", nextQuestion);
    quizMoveButton.textContent = Move.Next;
  });
}