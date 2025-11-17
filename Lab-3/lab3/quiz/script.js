let quizQuestions, quizMessages, quizMove;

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
            moveButton.onclick = startQuiz;
            moveButton.textContent = move[0];
            document.getElementById('quizWindow').append(moveButton);
        })
        .catch(error => {
            console.error('Ошибка загрузки:', error);
        });

});

function startQuiz() {
    document.getElementById('quizWindow').classList.add('beehive__quiz-window_start');
    console.log('Quiz запущен!');
    console.log('Вопросы:', quizQuestions);
    console.log('Сообщения:', quizMessages);
    console.log('Кнопки:', quizMove);
}