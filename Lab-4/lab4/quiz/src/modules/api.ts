import { SERVER_CONFIG } from "../config";
import type { IQuestions, IUserAnswers } from "../../../shared/types.js";
export async function getResult(answers: IUserAnswers[]) {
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
        throw new Error(error instanceof Error ? `Ошибка проверки ответов квиза: ${error.message}` : "Неизвестная ошибка при проверке ответов");
    }
}

/* ✅ Всё хорошо */
export async function checkAnswer(answer: IUserAnswers) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/checkAnswer`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                questionId: answer.questionId,
                userAnswer: answer.answerId,
            }),
        });

        if (!response.ok) {
            throw new Error(`Ошибка доступа к ответам ${response.status}`);
        }
        return await response.json();

    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка проверки ответа: ${error.message}` : "Неизвестная ошибка при проверке ответа");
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
