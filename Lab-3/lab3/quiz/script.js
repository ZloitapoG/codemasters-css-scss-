import { correctAnswers } from "./correctAnswer.js";
let quizQuestions, quizMessages, quizMove;
let quizMoveButton;
document.addEventListener('DOMContentLoaded', function () {
    Promise.all([
        fetch('http://localhost:3000/questions'),
        fetch('http://localhost:3000/message'),
        fetch('http://localhost:3000/move')
    ])
        .then(responses => Promise.all(responses.map(r => r.json())))
        .then(([questions, message, move]) => {
            quizQuestions = questions;
            quizMessages = message;
            quizMove = move;
            console.log('Данные загружены!');

            let moveButton = document.createElement('button');
            moveButton.className = "button button_next";
            moveButton.type = "button";
            moveButton.onclick = preQuiz;
            moveButton.textContent = move[0];
            document.getElementById('quizWindow').append(moveButton);
            quizMoveButton = moveButton;
        })
        .catch(error => {
            console.error('Ошибка загрузки:', error);
        });

});

function preQuiz() {

    document.getElementById('quizWindow').classList.add('beehive__quiz-window_start');
    quizMoveButton.textContent = quizMove[1];
    quizMoveButton.onclick = null;
    startQuiz();
}
function startQuiz() {
    
    let indexQuestions = 0;
    showQuestions(indexQuestions);

    quizMoveButton.addEventListener('click', nextAnswer);

    function nextAnswer() {
        indexQuestions++;
        console.log(`${indexQuestions}`);
        if(indexQuestions>=quizQuestions.length){
            quizMoveButton.textContent = quizMove[3];
            quizMoveButton.removeEventListener('click', nextAnswer);
            quizMoveButton.onclick = showResults;
        }
    }

    function showQuestions(index) {
        document.getElementById('number').append(quizQuestions[index].number);
        document.getElementById('questionText').append(quizQuestions[index].question);
        const countAnswers = quizQuestions[index].answers.length;
        for (let i = 0; i < countAnswers; i++) {
            const answer = document.createElement('button');
            answer.type = 'button';
            answer.id = i+1;
            answer.classList = 'button';
            answer.textContent = `${quizQuestions[index].answers[i]}`;
            answer.addEventListener('click', () => console.log(`${answer.id}`) );
            document.getElementById('quizVariants').append(answer);
        }
        //console.log();
    }
}
    function showResults(){
        console.log("Молодец!");
        //Удалить вопросы и ответы
        quizMoveButton.textContent = quizMove[0];
        quizMoveButton.onclick = preQuiz;
    }
