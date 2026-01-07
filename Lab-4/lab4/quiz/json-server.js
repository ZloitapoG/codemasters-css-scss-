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
server.patch('/questionFormulation', async (req, res) => {
    try {
        const { questionId, content, bingo } = req.body;
        const resQuestion = await fetch(`http://localhost:${PORT}/questions/${questionId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                question: content
            })
        });
        if (!resQuestion.ok) {
            throw new Error(`Ошибка доступа вопросу с id: ${questionId} в БД ${resQuestion.status}`);
        }
        const resCorrectAnswer = await fetch(`http://localhost:${PORT}/correctAnswer`,);
        if (!resCorrectAnswer.ok) {
            throw new Error(`Ошибка доступа к верным ответам в БД ${resCorrectAnswer.status}`);
        }
        const allAnswers = await resCorrectAnswer.json();
        const answerIndex = allAnswers.findIndex(e => e.questionId == questionId);
        const needId = allAnswers[answerIndex].id; //думаю что questionId и id в верных ответах со временем могут отличаться.
        await fetch(`http://localhost:${PORT}/correctAnswer/${needId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ answerId: bingo })
        });
    } catch (error) {
        console.error('Error in questionFormulation endpoint:', error);
    }
});
server.put('/variantAnswer', async (req, res) => {
    try {
        const { questionId, answerId, content } = req.body;
        const response = await fetch(`http://localhost:${PORT}/questions/${questionId}`);
        if (!response.ok) {
            throw new Error(`Ошибка доступа вопросу с id: ${questionId} к БД ${response.status}`);
        }
        const question = await response.json();
        const variant = question.answers.find(e => e.id === answerId);
        if (variant) { variant.value = content }
        console.log(variant.value);
        const updateResponse = await fetch(`http://localhost:${PORT}/questions/${questionId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(question)
        });
        if (!updateResponse.ok) {
            throw new Error(`Ошибка доступа вопросу с id: ${questionId}, к БД ${updateResponse.status}`);
        }

    } catch (error) {
        console.error('Error in variantAnswer endpoint:', error);
    }
});
server.use(router);
server.listen(PORT, () => {
    console.log(`Сервер: http://localhost:${PORT}`);
});