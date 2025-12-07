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

/* ❌ Очень сильно переусложняешь. Можно сделать намного проще. Я показывал это на созвоне.
    Например, вот так:
    1. КОгда юзер отвечает на вопрос, ты добавляешь в массив answers (в script.js) объект {answerId, questionId} (id вопроса, и id выбранного ответа). Именно id, а не индекс массива или текст ответа (для этого придется немного доработать db.json)
    2. Когда юзер отвечает на следующий вопрос, так же добавляешь новый объект. 
    3. В итоге, после того как ты ответишь на все вопросы у тебя в массиве будет несколько объектов (в нашем случае 2, поскольку у нас всего 2 вопроса)
    4. Этот объект пропускаешь через JSON.stringify и в POST запросе отправляешь на бек. 
    5. На беке, берется массив и каждый ответ проверяется на правильность (аналогично checkAnswer). 
    6. Если ответ правильный +1 балл, если нет - ничего и в конце возвращаешь количество баллов.
*/
export async function incrementTotal(numUser) {
    try {
        const getResponse = await fetch(`${SERVER_CONFIG.BASE_URL}/score/${numUser}`);
        if (!getResponse.ok) {
            throw new Error('Не удалось получить текущий score');
        }

        const currentData = await getResponse.json();
        const newTotal = (currentData.total) + 1;
        const patchResponse = await fetch(`${SERVER_CONFIG.BASE_URL}/score/${numUser}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                total: newTotal
            })
        });

        if (!patchResponse.ok) {
            throw new Error(`Ошибка обновления total: ${patchResponse.status}`);
        }

        return newTotal;

    } catch (error) {
        throw new Error(`Ошибка увеличения total: ${error.message}`);
    }
}
export async function zeroTotal(numUser) {
    try {
        const getResponse = await fetch(`${SERVER_CONFIG.BASE_URL}/score/${numUser}`);
        if (!getResponse.ok) {
            throw new Error('Не удалось получить текущий score');
        }
        const newTotal = 0;

        const patchResponse = await fetch(`${SERVER_CONFIG.BASE_URL}/score/${numUser}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                total: newTotal
            })
        });
        if (!patchResponse.ok) {
            throw new Error(`Ошибка обновления total: ${patchResponse.status}`);
        }
        return newTotal;

    } catch (error) {
        throw new Error(`Ошибка сброса total: ${error.message}`);
    }
}
export async function getTotal(numUser) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/score/${numUser}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`Ошибка доступа к total ${response.status}`);
        }
        return {
            total: data.total
        };
    } catch (error) {
        console.error('Ошибка проверки total:', error);
    }
}


/* ✅ Всё хорошо */
export async function checkAnswer(questionId, userAnswer) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/checkAnswer`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                questionId: questionId.toString(),
                userAnswer: Number(userAnswer)
            })
        });

        if (!response.ok) {
            throw new Error(`Ошибка доступа к ответам ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        throw new Error(`Ошибка проверки ответа: ${error.message}`);
    }
}
//export function checkAnswer(questionId, userAnswer) {
//    return correctAnswers[questionId] === userAnswer;
//}

//export function getCorrectAnswer(questionId) {
//    return correctAnswers[questionId] || null;
//}

// ❌ Проверка должна происходить на сервере. Ты оправляешь номер вопроса, номер ответа. Бек сам всё проверяет и позвращает
/*    {
    isCorrect: isCorrect,
    correctAnswer: correctAnswer
}; */
// у тебя же вся проверка происходит на клиенте. Клиент по минимуму должен производить бизнес-логику. Всё что можно вынести на бек - выносится туда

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
