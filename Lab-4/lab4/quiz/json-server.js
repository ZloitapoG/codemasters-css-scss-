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
        const resCorrectAnswer = await fetch(`http://localhost:${PORT}/correctAnswer`);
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
server.post('/newQuestion', async (req, res) => {
    try {
        const { question, answers, answerId } = req.body;
        const response = await fetch(`http://localhost:${PORT}/questions`);
        if (!response.ok) {
            throw new Error(`Ошибка доступа к вопросам в БД ${response.status}`);
        }
        const allQuestions = await response.json();
        let idArray = new Array(allQuestions.length).fill(0);
        allQuestions.forEach((id, index) => {
            idArray[index] = allQuestions[index].id;
        })
        //найти новый id (минимально-свободный):
        let newId = 1;
        idArray.sort((a, b) => a - b);
        for (let i = 0; i < allQuestions.length - 1; i++) {
            if (idArray[i] === newId) {
                newId++;
            }
            else if (idArray[i] > newId) {
                break;
            }
        }
        if (idArray.length > 0 && newId <= idArray[idArray.length - 1]) {
            newId = idArray[idArray.length - 1] + 1;
        }
        const newNumber = `${newId}. `;
        const newResponse = await fetch(`http://localhost:${PORT}/questions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: newId,
                number: newNumber,
                question: question,
                answers: answers
            })
        });
        if (!newResponse.ok) {
            throw new Error(`Ошибка записи вопроса с id: ${newId}, к БД ${newResponse.status}`);
        }
        const newAnswers = await fetch(`http://localhost:${PORT}/correctAnswer`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: newId,
                questionId: newId,
                answerId: answerId
            })
        });
        if (!newAnswers.ok) {
            throw new Error(`Ошибка записи ответа на вопрос с id: ${newId}, к БД ${newAnswers.status}`);
        }
        res.status(201).json({ success: true });
    } catch (error) {
        console.error('Error in newQuestion endpoint:', error);
    }
});
server.delete('/deleteQuestion/:questionId', async (req, res) => {
    try {
        const { questionId } = req.params;
        const response = await fetch(`http://localhost:${PORT}/questions/${questionId}`);
        const allQuestions = await response.json();
        const resQuestion = await fetch(`http://localhost:${PORT}/questions/${questionId}`, {
            method: 'DELETE'
        });
        if (!resQuestion.ok) {
            throw new Error(`Ошибка доступа к вопросу №${questionId} в БД ${resQuestion.status}`);
        }
        const resCorrectAnswer = await fetch(`http://localhost:${PORT}/correctAnswer`,);
        if (!resCorrectAnswer.ok) {
            throw new Error(`Ошибка доступа к верным ответам в БД ${resCorrectAnswer.status}`);
        }
        const allAnswers = await resCorrectAnswer.json();
        const answerIndex = allAnswers.findIndex(e => e.questionId == questionId);
        let needId;
        if (answerIndex !== -1) { needId = allAnswers[answerIndex].id; }
        await fetch(`http://localhost:${PORT}/correctAnswer/${needId}`, {
            method: 'DELETE',
        });
        res.status(204).json({ success: true });
    } catch (error) {
        console.error('Error in deleteQuestion endpoint:', error);
    }
});
server.use(router);
server.listen(PORT, () => {
    console.log(`Сервер: http://localhost:${PORT}`);
});