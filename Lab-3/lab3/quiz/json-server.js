// ВАЖНО: Этот код работает только с json-server версии 0.17.x
// Не используй версию 1.0.0-beta - у неё другой API и будет ошибка ERR_MODULE_NOT_FOUND
// Установка: npm install json-server@0.17.4 --save-dev
// Я поправил сам, просто имей ввиду в будущем

import jsonServer from 'json-server';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(join(__dirname, 'public', 'data', 'db.json'));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Вот это лучше вынести в БД (db.json) в качестве отдельной таблицы. Если ты захочешь добавить еще вопросы, то тебе придется и сюда их добавлять. 
// Бек не должен никаким образом хранить инфу у себя, всё хранится в БД.
// В следующем задании это будет критично. Так же, для сравнения ответов (правильного и тот что юзер дал) лучше использовать id этих ответов. А не индекс в массиве/сам текст ответа. Индексы могут менять, а текст ответа может быть большим или просто трудносравнивым.
// id же всегда уникальный и никогда не меняется. Опять же, на созвоне мы про это говорили.

// Другими словами - ты на бек отправляешь id вопроса, id ответа. Бек обращается к таблице correctAnswers, находит нужный вопрос, и сравнивает одинаковы ли id твоего ответа и id ответа который в таблице. Если совпали - всё хорошо, если нет, то юзер дал неправильный ответ.
const correctAnswers = {
        "1": 2,
        "2": 3 
    };

server.post('/checkAnswer', (req, res) => {
    try {
        const { questionId, userAnswer } = req.body;
        const isCorrect = correctAnswers[questionId] === userAnswer;

        res.json({
            isCorrect,
            correctAnswer: correctAnswers[questionId]
        });
        
    } catch (error) {
        console.error('Error in checkAnswer endpoint:', error);
    }
});

server.use(router);
const PORT = 3000
server.listen(PORT, () => {
    console.log(`Сервер: http://localhost:${PORT}`);
});