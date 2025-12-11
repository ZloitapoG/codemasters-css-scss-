/*
  Привет, я прошелся по твоему коду и оставил комментарии.
  Если ошибки повторяются, я мог не пометить их все - проверь сама весь код на похожие проблемы.

  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, рекомендация
  ✅ - Хорошо сделано
  💡 - Подсказка или альтернативный вариант
*/

/* ✅ Хорошая организация импортов - логичное разделение на модули */
import { getQuizData, checkAnswer, getResult } from './modules/api.js';
import { getRandomMessage, clearButton } from './modules/utils.js';
import { moveMessage } from './modules/moveMessage.js';
import './styles/reset.scss';
import './styles/style.scss';

/* ⚠️ Объявление переменных через запятую работает, но менее читаемо */
/* Лучше отдельно на каждой строке */
let quizQuestions, quizMessages, quizMove;// одинаковая роль у переменных, потому и в одну строку.
let quizMoveButton;
let indexQuestions = 0;
let answers = [];
//const user = 11;// допустим играет юзер №1(единственный)

document.addEventListener('DOMContentLoaded', async function () {
    try {
        const { questions } = await getQuizData();
        const messageEl = document.querySelector('.message');
        const quizWindowEl = document.getElementById('quizWindow');
        if (messageEl === null || quizWindowEl === null) {
            throw new Error((`Не найдены элементы DOM при загрузке страницы`));
        }
        quizQuestions = questions;
        quizMessages = moveMessage.message;
        quizMove = moveMessage.move;
        // ⚠️ moveButton лучше объявить через const, так как она не переприсваивается далее
        const moveButton = document.createElement('button');
        moveButton.className = "button button_next";
        moveButton.type = "button";
        // ⚠️ Лучше использовать addEventListener вместо onclick, поскольку onclick стирает прошлые обработчики
        moveButton.addEventListener('click', preQuiz);
        moveButton.textContent = quizMove[0];
        // ❌ Не проверяешь, что элемент существует. Может быть null
        messageEl.textContent = quizMessages.startEnd[0];
        quizWindowEl.append(moveButton);
        quizMoveButton = moveButton;

    } catch (error) {
        //console.error('Ошибка загрузки:', error);
        // ⚠️ Хорошо обрабатываешь ошибку, но лучше показать сообщение пользователю
        // Например: document.querySelector('.message').textContent = 'Ошибка загрузки данных';
        document.querySelector('.message').textContent = quizMessages.startEnd[2];
    }
    // ⚠️ Ненужная точка с запятой после закрывающей скобки

});

function preQuiz() {
    const quizVariantsEl = document.getElementById('quizVariants');
    const messageEl = document.querySelector('.message');
    const quizWindowEl = document.getElementById('quizWindow');
    if (quizVariantsEl === null || messageEl === null || quizWindowEl === null) {
        throw new Error((`Не найдены элементы DOM при подготовке к квизу preQuiz`));
    }
    quizWindowEl.classList.add('beehive__quiz-window_start');
    quizVariantsEl.classList.remove('variants__container_result');
    quizMoveButton.textContent = quizMove[1];
    quizMoveButton.disabled = true;
    // ❌ Снова не проверяешь существование элемента
    messageEl.textContent = quizMessages.startEnd[0];
    // ⚠️ innerHTML = '' работает, но можно использовать textContent = '' для текста
    quizVariantsEl.textContent = '';
    startQuiz();
}

function reStart() {
    const quizVariantsEl = document.getElementById('quizVariants');
    const questionTextEl = document.getElementById('questionText');
    if (quizVariantsEl === null || questionTextEl === null) {
        throw new Error((`Не найдены элементы DOM при перезапуске квиза reStart()`));
    }
    quizMoveButton = clearButton(quizMoveButton);
    quizMoveButton.textContent = quizMove[0];
    questionTextEl.innerHTML = '<span id="number" ></span>';
    quizVariantsEl.textContent = 'Попробовать еще раз?';
    // ⚠️ Тут addEventListener, хорошо. Но выше в коде использовала onclick - непоследовательно
    quizMoveButton.addEventListener('click', () => preQuiz());
}

async function startQuiz() {
    indexQuestions = 0;
    
    // ⚠️ Каждый раз добавляешь новый обработчик, они будут накапливаться
    // Лучше использовать clearButton или removeEventListener перед добавлением
    quizMoveButton = clearButton(quizMoveButton);
    quizMoveButton.addEventListener('click', nextQuestion);
    showQuestions(indexQuestions);
}
function showQuestions(index) {
    const numberEl = document.getElementById('number');
    const questionTextEl = document.getElementById('questionText');
    const quizVariantsEl = document.getElementById('quizVariants');
    const ghostEl = quizQuestions[index];
    if (quizVariantsEl === null || questionTextEl === null || numberEl === null) {
        throw new Error((`Не найдены элементы DOM при отображении вопроса showQuestions(index)`));
    }
    // ❌ Не проверяешь, что quizQuestions[index] существует
    // Может быть undefined, если index выходит за границы
    if (ghostEl === undefined) { throw new Error((`Вышли за границы массива вопросов квиза`)); }
    numberEl.append(quizQuestions[index].number);
    questionTextEl.append(quizQuestions[index].question);
    // ✅ Хорошо используешь const
    //const countAnswers = quizQuestions[index].answers.length;
    // 💡 Можно использовать forEach вместо for:
    quizQuestions[index].answers.forEach((answerObj) =>
    //for (let i = 0; i < countAnswers; i++) 
    {
        const answer = document.createElement('button');
        answer.type = 'button';
        /* ⚠️ Используешь ID для хранения номера ответа. Лучше data-атрибут */
        /* answer.dataset.answerId = i + 1; */
        answer.id = answerObj.id;
        // ❌ classList это объект, нужно classList.add('button') из-за этого ошибка
        // Или className = 'button' (как строка)
        answer.classList.add('button');
        // ⚠️ Ненужные фигурные скобки в шаблонной строке, можно просто:
        // answer.textContent = quizQuestions[index].answers[i];
        answer.textContent = answerObj.value;
        // ✅ Правильно используешь addEventListener
        answer.addEventListener('click', () => analyzeAnswer(answerObj.id, index));
        quizVariantsEl.append(answer);
    })
}

async function nextQuestion() {
    const quizVariantsEl = document.getElementById('quizVariants');
    const questionTextEl = document.getElementById('questionText');
    const messageEl = document.querySelector('.message');
    if (quizVariantsEl === null || questionTextEl === null || messageEl === null) {
        throw new Error(('Не найдены элементы DOM при отображении следующего вопроса nextQuestion()'));
    }
    indexQuestions++;
    if (indexQuestions >= quizQuestions.length) {
        quizMoveButton.disabled = false;
        console.log(answers);
        const result = await getResult(answers);
        quizMoveButton.textContent = quizMove[2];
        quizMoveButton = clearButton(quizMoveButton);
        quizVariantsEl.classList.add('variants__container_result');
        questionTextEl.innerHTML = '<div>Квиз подошел к концу, твой результат:</div>';
        quizVariantsEl.innerHTML = `<div>Из ${quizQuestions.length} вопросов ты ответил на ${result}, поздравляем!</div>`;
        messageEl.textContent = quizMessages.startEnd[1];
        quizMoveButton.addEventListener('click', () => reStart());
    }
    else {
        quizMoveButton.disabled = true;
        quizMoveButton.textContent = quizMove[1];
        questionTextEl.innerHTML = '<span id="number" ></span>';
        quizVariantsEl.textContent = '';
        showQuestions(indexQuestions);
    }
}
function analyzeAnswer(numberOfAnswer, index) {
    const numberOfAnswerEl = document.getElementById(numberOfAnswer);
    const messageEl = document.querySelector('.message');
    if (numberOfAnswerEl === null || messageEl === null) {
        throw new Error((`Не найдены элементы DOM при обработке ответа ${numberOfAnswer} analyzeAnswer(numberOfAnswer, index)`));
    }
    quizMoveButton = clearButton(quizMoveButton);
    // ⚠️ Ненужные фигурные скобки: можно просто numberOfAnswer
    document.querySelectorAll('button[id]').forEach(btn => btn.classList.remove('button_check'))
    numberOfAnswerEl.classList.add('button_check');
    quizMoveButton.disabled = false;
    
    /* ⚠️ Тут добавляешь обработчик на клик "Ответить" */
    /* Можно было бы вынести эту функцию отдельно для читаемости */
    quizMoveButton.addEventListener('click', async function colorAnswer() {
        // 💡 Можно короче: document.querySelectorAll('.button').forEach(btn => btn.disabled = true)
        document.querySelectorAll('button[id]').forEach(btn => btn.disabled = true)
        const questionId = index + 1;
        try {
            const result = await checkAnswer(questionId, numberOfAnswer);
            answers.push({questionId: questionId, answerId: numberOfAnswer});
            if (result.isCorrect) {
                numberOfAnswerEl.classList.remove('button_check');
                numberOfAnswerEl.classList.add('button_correct');
                messageEl.textContent = getRandomMessage(quizMessages.correctMessage);
                /* 
                ❌ Логику по подсчёту ответов лучше вынести на бек. Отправляешь массив объектов (вопрос, ответ) на бек, а уже бек всё подсчитывает.
                    Логика по подсчёт обьычно чуть сложнее, поэтому на фронте держать её не очень удобно, тем более в таком виде (в этой функции много всего навалено и очень тяжело читать такой код)
                */
            }
            else {
                const correctAnswer = result.correctAnswer;
                const correctAnswerEl = document.getElementById(correctAnswer);
                if (correctAnswerEl === null) {
                    throw new Error(('Не найден элемент DOM, соответствующий правильному ответу квиза analyzeAnswer(numberOfAnswer, index)'));
                }
                numberOfAnswerEl.classList.remove('button_check');
                numberOfAnswerEl.classList.add('button_wrong');
                correctAnswerEl.classList.add('button_correct');
                messageEl.textContent = getRandomMessage(quizMessages.wrongMessage);
            }
        } catch (error) {
            messageEl.textContent = quizMessages.startEnd[3];
        }
        quizMoveButton = clearButton(quizMoveButton);
        quizMoveButton.addEventListener('click', nextQuestion);
        quizMoveButton.textContent = quizMove[3];
    })

}
