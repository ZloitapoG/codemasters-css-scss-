/*
  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, но лучше поправить
  ✅ - Хорошо сделано
  💡 - Подсказка
*/
import { SERVER_CONFIG } from "../../quiz/src/config";
// ⚠️ IUserAnswers не используется - можно убрать
import { Endpoint, type IAnswers, type IQuestions, type ICorrectAnswer } from "../../shared/types";
// ✅ Хорошая типизация и обработка ошибок
export async function getAnswerData(): Promise<ICorrectAnswer[]> {
    try {
        const answersRes = await fetch(`${SERVER_CONFIG.BASE_URL}/correctAnswer`);
        if (!answersRes.ok) {
            throw new Error(
                `Ошибка загрузки данных ${answersRes.status} : ответы не загружены`
            );
        }
        const correctAnswers: ICorrectAnswer[] = await answersRes.json();
        return correctAnswers;
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "Неизвестная ошибка при загрузке верных ответов");
    }
}
// ❌ Функция слишком сложная - 65 строк с 4-мя if-блоками.
// ❌ Нет возвращаемого типа - TypeScript выводит any из response.json()
// 💡 Лучше разбить на отдельные функции: updateQuestion, updateVariant, createQuestion, deleteQuestion
// 💡 Каждая функция будет иметь явные типы параметров и возврата
/*export const api = async<T extends unknown[]>(query: Query, endpoint: Endpoint, ...args: T) => {
    let responseParam: IQuery = {
        method: query,
        headers: { "Content-Type": "application/json" }
    };
    if (endpoint === Endpoint.editQuestion && query === Query.PATCH) {
        const questionId = args[0] as number;
        const content = args[1] as string;
        const answerId = args[2] as number;
        responseParam = {
            method: Query.PATCH,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                questionId: questionId,
                content: content,
                answerId: answerId
            }),
        };
    }
    if (endpoint === Endpoint.editVariant && query === Query.PUT) {
        const questionId = args[0] as number;
        const answerId = args[1] as number;
        const content = args[2] as string;
        responseParam = {
            method: Query.PUT,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                questionId: questionId,
                answerId: answerId,
                content: content
            }),
        };
    }
    if (endpoint === Endpoint.addQuestion && query === Query.POST) {
        const question = args[0] as string;
        const answers = args[1] as IAnswers[];
        const answerId = args[2] as number;
        responseParam = {
            method: Query.POST,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                question: question,
                answers: answers,
                answerId: answerId
            }),
        };
    }
    if (endpoint === Endpoint.delQuestion && query === Query.DELETE) {
        const questionId = args[0] as number;
        endpoint = `${endpoint}/${String(questionId)}` as Endpoint;
        responseParam = {
            method: Query.DELETE
        };
    }
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/${endpoint}`, responseParam);
        if (!response.ok) {
            throw new Error(
                `Не удалось выполнить запрос: ${response.status} для эндпоинта: ${endpoint}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка api: ${error.message} на эндпоинте: ${endpoint}` : "Неизвестная ошибка при доступе к БД");
    }
};*/
export async function updateQuestionApi(questionId: number, content: string, answerId: number): Promise<IQuestions> {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/${Endpoint.editQuestion}`, {
            method: 'PATCH',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                questionId: questionId,
                content: content,
                answerId: answerId
            }),
        });
        if (!response.ok) {
            throw new Error(
                `Не удалось редактировать вопрос с id:${questionId}, ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка доступа к вопросам: ${error.message}` : "Неизвестная ошибка при доступе к вопросу");
    }
}
export async function updateVariantApi(questionId: number, answerId: number, content: string): Promise<IQuestions> {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/${Endpoint.editVariant}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                questionId: questionId,
                answerId: answerId,
                content: content,
            }),
        });
        if (!response.ok) {
            throw new Error(
                `Не удалось редактировать вариант ответа: ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка доступа к вариантам ответа текущего вопроса: ${error.message}` : "Неизвестная ошибка при доступе к варинату ответа");
    }
}
export async function createQuestionApi(question: string, answers: IAnswers[], answerId: number): Promise<IQuestions> {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/${Endpoint.addQuestion}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                question: question,
                answers: answers,
                answerId: answerId
            }),
        });
        if (!response.ok) {
            throw new Error(
                `Не удалось добавить новый вопрос: ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка добавления нового вопроса: ${error.message}` : "Неизвестная ошибка при доступе к БД");
    }
}
export async function deleteQuestionApi(questionId: number): Promise<void> {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/${Endpoint.delQuestion}/${questionId}`, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error(
                `Не удалось удалить вопрос: ${response.status}`
            );
        }
        return;
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка доступа к вопросам: ${error.message}` : "Неизвестная ошибка при доступе к БД");
    }
}