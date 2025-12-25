import { getQuizData, checkAnswer, getResult } from "./modules/api.js";
import { getRandomMessage, clearButton, checkDiv, checkHeading, checkButton, checkSpan } from "./modules/utils.js";
import { moveMessage } from "./modules/moveMessage.js";
import type { IAnswers, IQuestions, IUserAnswers } from "./modules/types.js";
let quizQuestions;
let quizMessages;
let quizMove;
let quizMoveButton;
let indexQuestions = 0;
let answers: IUserAnswers[] = [];
let currentAnswer: IUserAnswers;
document.addEventListener("DOMContentLoaded", async function () {
  try {
    const questions = await getQuizData();
    const messageEl = checkDiv(document.querySelector(".message"));
    const quizWindowEl = checkDiv(document.getElementById("quizWindow"));

    quizQuestions = questions;
    quizMessages = moveMessage.message;
    quizMove = moveMessage.move;
 
    const moveButton = document.createElement("button");
    moveButton.className = "button button_next";
    moveButton.type = "button";
    moveButton.addEventListener("click", preQuiz);
    moveButton.textContent = quizMove[0];

    messageEl.textContent = quizMessages.startEnd[0];
    quizWindowEl.append(moveButton);
    quizMoveButton = moveButton;
  } catch (error) {

    document.querySelector(".message").textContent = quizMessages.startEnd[2];
  }

});

function preQuiz() {
  const quizVariantsEl = checkDiv(document.getElementById("quizVariants"));
  const messageEl = checkDiv(document.querySelector(".message"));
  const quizWindowEl = checkDiv(document.getElementById("quizWindow"));
 
  quizWindowEl.classList.add("beehive__quiz-window_start");
  quizVariantsEl.classList.remove("variants-container_result");
  quizMoveButton.textContent = quizMove[1];
  quizMoveButton.disabled = true;
  messageEl.textContent = quizMessages.startEnd[0];
  quizVariantsEl.textContent = "";
  answers = [];
  startQuiz();
}

function reStart() {
  const quizVariantsEl = checkDiv(document.getElementById("quizVariants"));
  const questionTextEl = checkHeading(document.getElementById("questionText"));

  quizMoveButton = clearButton(quizMoveButton);
  quizMoveButton.textContent = quizMove[0];
  questionTextEl.innerHTML = '<span id="number" ></span>';
  quizVariantsEl.textContent = "Попробовать еще раз?";
  quizMoveButton.addEventListener("click", () => preQuiz());
}

async function startQuiz() {
  indexQuestions = 0;

  quizMoveButton = clearButton(quizMoveButton);
  quizMoveButton.addEventListener("click", nextQuestion);
  showQuestions(indexQuestions);
}
function showQuestions(index) {
  const numberEl = checkSpan(document.getElementById("number"));
  const questionTextEl = checkHeading(document.getElementById("questionText"));
  const quizVariantsEl = checkDiv(document.getElementById("quizVariants"));

  const ghostEl = quizQuestions[index];
  if (ghostEl === undefined) {
    throw new Error(`Вышли за границы массива вопросов квиза`);
  }
  numberEl.append(quizQuestions[index].number);
  questionTextEl.append(quizQuestions[index].question);

  quizQuestions[index].answers.forEach((answerObj) =>
    {
      const answer = document.createElement("button");
      answer.type = "button";
      answer.id = answerObj.id;
      answer.classList.add("button");
      answer.textContent = answerObj.value;
      answer.addEventListener("click", () => {
        currentAnswer = {questionId:index, answerId: index}
        analyzeAnswer(currentAnswer);

      });
      quizVariantsEl.append(answer);
    }
  );
}

async function nextQuestion() {
  const quizVariantsEl = checkDiv(document.getElementById("quizVariants"));
  const questionTextEl = checkDiv(document.getElementById("questionText"));
  const messageEl = checkDiv(document.querySelector(".message"));

  indexQuestions++;
  if (indexQuestions >= quizQuestions.length) {
    quizMoveButton.disabled = false;
    const result = await getResult(answers);
    quizMoveButton.textContent = quizMove[2];
    quizMoveButton = clearButton(quizMoveButton);
    quizVariantsEl.classList.add("variants-container_result");
    questionTextEl.innerHTML =
      "<div>Квиз подошел к концу, твой результат:</div>";
    quizVariantsEl.innerHTML = `<div>Из ${quizQuestions.length} вопросов ты ответил на ${result}, поздравляем!</div>`;
    messageEl.textContent = quizMessages.startEnd[1];
    quizMoveButton.addEventListener("click", () => reStart());
  } else {
    quizMoveButton.disabled = true;
    quizMoveButton.textContent = quizMove[1];
    questionTextEl.innerHTML = '<span id="number" ></span>';
    quizVariantsEl.textContent = "";
    showQuestions(indexQuestions);
  }
}
function analyzeAnswer(numberOfAnswer: number, index) {
  const numberOfAnswerEl = checkButton(document.getElementById(String(numberOfAnswer)));
  const messageEl = checkDiv(document.querySelector(".message"));
  quizMoveButton = clearButton(quizMoveButton);

  document
    .querySelectorAll("button[id]")
    .forEach((btn) => btn.classList.remove("button_check"));
  numberOfAnswerEl.classList.add("button_check");
  quizMoveButton.disabled = false;

  quizMoveButton.addEventListener("click", async function colorAnswer() {
    const buttonsEl = document.querySelectorAll("button[id]");
    buttonsEl.forEach((btn) => ((btn as HTMLButtonElement).disabled = true));
    const questionId = index + 1;
    try {
      currentAnswer = {questionId:questionId, answerId:numberOfAnswer}
      const result = await checkAnswer(currentAnswer);
      answers.push({ questionId: questionId, answerId: numberOfAnswer });
      if (result.isCorrect) {      
        numberOfAnswerEl.classList.remove("button_check");
        numberOfAnswerEl.classList.add("button_correct");
        messageEl.textContent = getRandomMessage(quizMessages.correctMessage);

      } else {
        const correctAnswer = result.correctAnswer;
        const correctAnswerEl = checkButton(document.getElementById(correctAnswer));

        numberOfAnswerEl.classList.remove("button_check");
        numberOfAnswerEl.classList.add("button_wrong");
        correctAnswerEl.classList.add("button_correct");
        messageEl.textContent = getRandomMessage(quizMessages.wrongMessage);
      }
    } catch (error) {
      messageEl.textContent = quizMessages.startEnd[3];
    }
    quizMoveButton = clearButton(quizMoveButton);
    quizMoveButton.addEventListener("click", nextQuestion);
    quizMoveButton.textContent = quizMove[3];
  });
}
