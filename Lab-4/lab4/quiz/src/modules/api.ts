import { SERVER_CONFIG } from "../config.js";

export async function getQuizData() {
    try {
        const questionsRes = await fetch(`${SERVER_CONFIG.BASE_URL}/questions`);
        if (!questionsRes.ok) {
            throw new Error(
                `Ошибка загрузки данных ${questionsRes.status} : вопросы не загружены`
            );
        }

        const questions = await questionsRes.json();
        return { questions };
    } catch (error) {
        throw new Error(error.message);
    }
}
export async function getResult(answers) {
    if (!Array.isArray(answers)) {
        throw new Error("answers должен быть массивом");
    }
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/result`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                answers: answers,
            }),
        });
        if (!response.ok) {
            throw new Error(
                `Ошибка доступа к ответам пользователя: ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(`Ошибка проверки ответов квиза: ${error.message}`);
    }
}

/* ✅ Всё хорошо */
export async function checkAnswer(questionId, userAnswer) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/checkAnswer`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                questionId: questionId,
                userAnswer: userAnswer,
            }),
        });

        if (!response.ok) {
            throw new Error(`Ошибка доступа к ответам ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        throw new Error(`Ошибка проверки ответа: ${error.message}`);
    }
}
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
