/*
  Привет, я прошелся по твоему коду и оставил комментарии.
  Если ошибки повторяются, я мог не пометить их все - проверь сам весь код на похожие проблемы.

  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, рекомендация
  ✅ - Хорошо сделано
  💡 - Подсказка или альтернативный вариант
*/

const { getQuizData } = require( './modules/api.js');
const { checkAnswer, getCorrectAnswer } = require( './modules/correctAnswer.js');
const { getRandomMessage, clearButton } = require( './modules/utils.js');
require( './styles/reset.scss');
require( './styles/style.scss');

let quizQuestions, quizMessages, quizMove;
let quizMoveButton;
let indexQuestions = 0;
let goodResult = 0;

document.addEventListener('DOMContentLoaded', async function () {
    try {
        const { questions, message, move } = await getQuizData();
        quizQuestions = questions;
        quizMessages = message;
        quizMove = move;

        // ⚠️ moveButton лучше объявить через const, так как она не переприсваивается далее
        let moveButton = document.createElement('button');
        moveButton.className = "button button_next";
        moveButton.type = "button";
        // ⚠️ Лучше использовать addEventListener вместо onclick, поскольку onclick стирает прошлые обработчики
        moveButton.onclick = preQuiz;
        moveButton.textContent = move[0];
        // ❌ Не проверяешь, что элемент существует. Может быть null
        document.querySelector('.message').textContent = quizMessages.startEnd[0];
        document.getElementById('quizWindow').append(moveButton);
        quizMoveButton = moveButton;

    } catch (error) {
        console.error('Ошибка загрузки:', error);
        // ⚠️ Хорошо обрабатываешь ошибку, но лучше показать сообщение пользователю
        // Например: document.querySelector('.message').textContent = 'Ошибка загрузки данных';
    };
    // ⚠️ Ненужная точка с запятой после закрывающей скобки

});

function preQuiz() {
    document.getElementById('quizWindow').classList.add('beehive__quiz-window_start');
    document.getElementById('quizVariants').classList.remove('variants__container_result');
    quizMoveButton.textContent = quizMove[1];
    // ❌ Снова не проверяешь существование элемента
    document.querySelector('.message').textContent = quizMessages.startEnd[0];
    // ⚠️ innerHTML = '' работает, но можно использовать textContent = '' для текста
    document.getElementById('quizVariants').innerHTML = '';
    startQuiz();
}

function reStart() {
    quizMoveButton = clearButton(quizMoveButton);
    quizMoveButton.textContent = quizMove[0];
    document.getElementById('questionText').innerHTML = '<span id="number" ></span>';
    document.getElementById('quizVariants').innerHTML = 'Попробовать еще раз?';
    // ⚠️ Тут addEventListener, хорошо. Но выше в коде использовал onclick - непоследовательно
    quizMoveButton.addEventListener('click', () => preQuiz());
}

function startQuiz() {
    indexQuestions = 0;
    goodResult = 0;
    // ⚠️ Каждый раз добавляешь новый обработчик, они будут накапливаться
    // Лучше использовать clearButton или removeEventListener перед добавлением
    quizMoveButton.addEventListener('click', nextQuestion);
    showQuestions(indexQuestions);
}
function showQuestions(index) {
    // ❌ Не проверяешь, что quizQuestions[index] существует
    // Может быть undefined, если index выходит за границы
    document.getElementById('number').append(quizQuestions[index].number);
    document.getElementById('questionText').append(quizQuestions[index].question);
    // ✅ Хорошо используешь const
    const countAnswers = quizQuestions[index].answers.length;
    // 💡 Можно использовать forEach вместо for:
    // quizQuestions[index].answers.forEach((answerText, i) => { ... })
    for (let i = 0; i < countAnswers; i++) {
        const answer = document.createElement('button');
        answer.type = 'button';
        answer.id = i + 1;
        // ❌ classList это объект, нужно classList.add('button') из-за этого ошибка
        // Или className = 'button' (как строка)
        answer.classList = 'button';
        // ⚠️ Ненужные фигурные скобки в шаблонной строке, можно просто:
        // answer.textContent = quizQuestions[index].answers[i];
        answer.textContent = `${quizQuestions[index].answers[i]}`;
        // ✅ Правильно используешь addEventListener
        answer.addEventListener('click', () => analizeAnswer(i + 1, index));
        document.getElementById('quizVariants').append(answer);
    }
}

function nextQuestion() {
    indexQuestions++;
    if (indexQuestions >= quizQuestions.length) {
        quizMoveButton.textContent = quizMove[2];
        quizMoveButton = clearButton(quizMoveButton);
        document.getElementById('quizVariants').classList.add('variants__container_result');
        document.getElementById('questionText').innerHTML = '<div>Квиз подошел к концу, твой результат:</div>';
        document.getElementById('quizVariants').innerHTML = `<div>Из ${quizQuestions.length} вопросов ты ответил на ${goodResult}, поздравляем!</div>`;
        document.querySelector('.message').textContent = quizMessages.startEnd[1];
        quizMoveButton.addEventListener('click', () => reStart());
    }
    else {
        quizMoveButton.textContent = quizMove[1];
        document.getElementById('questionText').innerHTML = '<span id="number" ></span>';
        document.getElementById('quizVariants').innerHTML = '';
        showQuestions(indexQuestions);
    }
}
// ⚠️ Опечатка в названии функции: "analizeAnswer" вместо "analyzeAnswer"
function analizeAnswer(numberOfAnswer, index) {

    quizMoveButton = clearButton(quizMoveButton);
    // ⚠️ Ненужные фигурные скобки: можно просто numberOfAnswer
    document.getElementById(`${numberOfAnswer}`).classList.add('button_check');
    // 💡 Можно короче: document.querySelectorAll('.button').forEach(btn => btn.disabled = true)
    for (let elem of document.querySelectorAll('button[id]')) {
        elem.disabled = true;
    }

    quizMoveButton.addEventListener('click', function colorAnswer() {
        const questionId = index + 1;
        const isCorrect = checkAnswer(questionId, numberOfAnswer);
        if (isCorrect) {
            document.getElementById(`${numberOfAnswer}`).classList.remove('button_check');
            document.getElementById(`${numberOfAnswer}`).classList.add('button_correct');
            document.querySelector('.message').textContent = getRandomMessage(quizMessages.correctMessage);
            goodResult++;
        }
        else {
            const correctAnswer = getCorrectAnswer(questionId, quizQuestions[index].answers.length);
            document.getElementById(`${numberOfAnswer}`).classList.remove('button_check');
            document.getElementById(`${numberOfAnswer}`).classList.add('button_wrong');
            document.getElementById(`${correctAnswer}`).classList.add('button_correct');
            document.querySelector('.message').textContent = getRandomMessage(quizMessages.wrongMessage);
        }
        quizMoveButton = clearButton(quizMoveButton);
        quizMoveButton.addEventListener('click', nextQuestion);
        quizMoveButton.textContent = quizMove[3];
    })

}
