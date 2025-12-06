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