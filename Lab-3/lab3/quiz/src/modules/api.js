// ✅ Хорошо вынесла URL в константу
import { SERVER_CONFIG } from "../config.js";

export async function getQuizData() {
    // ✅ Отлично используешь Promise.all для параллельных запросов
    // ❌ НЕТ ОБРАБОТКИ ОШИБОК - это критично
    // Нет проверки response.ok, нет try-catch
    // Если сервер вернет 404 или 500, приложение упадет
    //  ❌ В принципе нет смысла выносить message и move на бек. Можно их захардкодить
    try {
        //проверка
        const questionsRes = await fetch(`${SERVER_CONFIG.BASE_URL}/questions`);
        if (!questionsRes.ok) {
            throw new Error(`Ошибка загрузки данных ${questionsRes.status} : вопросы не загружены`);
        }
        //парсинг
        const questions = await questionsRes.json();
        return { questions };

    } catch (error) {
        throw new Error(error.message);
    }
}

// ❌ Проверка должна происходить на сервере. Ты оправляешь номер вопроса, номер ответа. Бек сам всё проверяет и позвращает 
/*    {
    isCorrect: isCorrect,
    correctAnswer: correctAnswer
}; */
// у тебя же вся проверка происходит на клиенте. Клиент по минимуму должен производить бизнес-логику. Всё что можно вынести на бек - выносится туда
export async function checkAnswer(questionId, userAnswer) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/answer`);
        if (!response.ok) {
            throw new Error(`Ответ не найден: ${response.status}`);
        }
        
        const correctAnswers = await response.json();
        const correctAnswer = correctAnswers[questionId];
        
        if (correctAnswer === undefined) {
            throw new Error(`Вопрос ${questionId} не найден`);
        }
        
        const isCorrect = (userAnswer === parseInt(correctAnswer));
        
        return {
            isCorrect: isCorrect,
            correctAnswer: correctAnswer
        };
    } catch (error) {
        throw new Error(error.message);
    }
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

//fetch('http://example.com/api')
//   │
//    ├─► ДО ответа (сетевая ошибка) ──────────────┐
//    │   - нет интернета                          │
//    │   - неверный URL                           │→ попадание в CATCH
//    │   - CORS ошибка                            │
//    │   - таймаут                                │
//    │                                            │
//    ├─► ПОСЛЕ ответа (HTTP ошибка) ──────────────┤
//    │   - 404 Not Found                          │
//    │   - 500 Server Error                       │→ НУЖНО ПРОВЕРЯТЬ response.ok
//    │   - 403 Forbidden                          │   и бросать ошибку вручную
//    │                                            │
//    └─► Успешный ответ (200 OK) ─────────────────┘
//        Дальше работаем с response.json()

// ⚠️ Это старый подход. Вместо этого можо добавить export в 4 строку в самое начало
//module.exports = { getQuizData };
