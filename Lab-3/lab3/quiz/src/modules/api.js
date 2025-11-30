// ✅ Хорошо вынес URL в константу
const BASE_URL = 'http://localhost:3000';

async function getQuizData() {
    // ✅ Отлично используешь Promise.all для параллельных запросов
    // ❌ НЕТ ОБРАБОТКИ ОШИБОК - это критично
    // Нет проверки response.ok, нет try-catch
    // Если сервер вернет 404 или 500, приложение упадет
    //  ❌ В принципе нет смысла выносить message и move на бек. Можно их захардкодить
    const [questions, message, move] = await Promise.all([
        fetch(`${BASE_URL}/questions`).then(r => r.json()),
        fetch(`${BASE_URL}/message`).then(r => r.json()),
        fetch(`${BASE_URL}/move`).then(r => r.json())
    ]);
    return { questions, message, move };
}

// 💡 Правильная версия с обработкой ошибок:
// async function getQuizData() {
//     try {
//         const [questionsRes, messageRes, moveRes] = await Promise.all([
//             fetch(`${BASE_URL}/questions`),
//             fetch(`${BASE_URL}/message`),
//             fetch(`${BASE_URL}/move`)
//         ]);
//
//         if (!questionsRes.ok || !messageRes.ok || !moveRes.ok) {
//             throw new Error('Ошибка загрузки данных');
//         }
//
//         const [questions, message, move] = await Promise.all([
//             questionsRes.json(),
//             messageRes.json(),
//             moveRes.json()
//         ]);
//
//         return { questions, message, move };
//     } catch (error) {
//         console.error('Ошибка загрузки данных квиза:', error);
//         throw error;
//     }
// }


// ⚠️ Это старый подход. Вместо этого можо добавить export в 4 строку в самое начало
module.exports = { getQuizData };
