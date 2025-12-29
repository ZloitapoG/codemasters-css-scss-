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
const PORT = 3000;
server.post('/checkAnswer', async (req, res) => {
    try {
        const { questionId, userAnswer } = req.body;

        const response = await fetch(`http://localhost:${PORT}/correctAnswer`);
        if (!response.ok) {
            throw new Error(`Ошибка доступа к ответам в БД ${response.status}`);
        }

        const key = await response.json();
        const correctAnswerObj = key.find(e => e.questionId == questionId);
        if (!correctAnswerObj) {
            throw new Error(`Вопрос №${questionId} не найден`);
        }
        const isCorrect = correctAnswerObj.answerId === userAnswer;

        res.json({
            isCorrect,
            correctAnswer: correctAnswerObj.answerId
        });

    } catch (error) {
        console.error('Error in checkAnswer endpoint:', error);
    }
});

server.post('/result', async (req, res) => {
    try {
        const { answers } = req.body;
        const response = await fetch(`http://localhost:${PORT}/correctAnswer`);
        if (!response.ok) {
            throw new Error(`Ошибка доступа к ответам в БД ${response.status}`);
        }
        const key = await response.json();
        if (answers.length !== key.length) {
            throw new Error('Количество ответов не корректно, возможно квиз пройден не до конца');
        }
        let result = 0;

        answers.forEach((element) => {
            const correctAnswerObj = key.find(e => e.questionId === element.questionId);
            if (!correctAnswerObj) {
                throw new Error(`Вопрос №${element.questionId} не найден`);
            }
            if (correctAnswerObj.answerId === element.answerId) { result++; }
        }
        );

        res.json(result);

    } catch (error) {
        console.error('Error in checkAnswer endpoint:', error);
    }
});

server.use(router);
server.listen(PORT, () => {
    console.log(`Сервер: http://localhost:${PORT}`);
});