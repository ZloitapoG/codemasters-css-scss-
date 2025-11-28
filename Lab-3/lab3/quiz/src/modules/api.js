const BASE_URL = 'http://localhost:3000';
async function getQuizData() {
    const [questions, message, move] = await Promise.all([
        fetch(`${BASE_URL}/questions`).then(r => r.json()),
        fetch(`${BASE_URL}/message`).then(r => r.json()),
        fetch(`${BASE_URL}/move`).then(r => r.json())
    ]);
    return { questions, message, move };
};

module.exports = { getQuizData };