import { SERVER_CONFIG } from "../../quiz/src/config";
import type { IAnswers, IQuestions, IUserAnswers } from "../../quiz/src/modules/types";
export async function getQuizData(): Promise<IQuestions[]> {
    try {
        const questionsRes = await fetch(`${SERVER_CONFIG.BASE_URL}/questions`);
        if (!questionsRes.ok) {
            throw new Error(
                `Ошибка загрузки данных ${questionsRes.status} : вопросы не загружены`
            );
        }
        const questions: IQuestions[] = await questionsRes.json();
        return questions;
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "Неизвестная ошибка при загрузке вопросов");
    }
}
export async function getAnswerData(): Promise<IUserAnswers[]> {
    try {
        const answersRes = await fetch(`${SERVER_CONFIG.BASE_URL}/correctAnswer`);
        if (!answersRes.ok) {
            throw new Error(
                `Ошибка загрузки данных ${answersRes.status} : вопросы не загружены`
            );
        }
        const correctAnswers: IUserAnswers[] = await answersRes.json();
        return correctAnswers;
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "Неизвестная ошибка при загрузке верных ответов");
    }
}
export async function patchQuestion(questionId: number, content: string, bingo: number) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/questionFormulation`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                questionId: questionId,
                content: content,
                bingo: bingo
            }),
        });
        if (!response.ok) {
            throw new Error(
                `Ошибка доступа к вопросам: ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка редактирования вопроса: ${error.message}` : "Неизвестная ошибка при доступе к вопросу");
    }
}
export async function putVarAnswer(questionId: number, answerId: number, content: string) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/variantAnswer`, {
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
                `Ошибка доступа вопросам при редактировании: ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка редактирования варианта ответа: ${error.message}` : "Неизвестная ошибка при доступе к варинату ответа");
    }
}
export async function putNewQuestion(question: string, answers: IAnswers[], answerId: number) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/newQuestion`, {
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
                `Ошибка доступа вопросам при добавлении нового вопроса: ${response.status}`
            );
        }
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка добавления нового вопроса: ${error.message}` : "Неизвестная ошибка при доступе к БД");
    }
}
/*export async function deleteDelQuestion(questionId: number) {
    try {
        const response = await fetch(`${SERVER_CONFIG.BASE_URL}/deleteQuestion/${questionId}`, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error(
                `Ошибка доступа вопросам при удалении вопроса: ${response.status}`
            );
        }
        console.log(`Передаю id на сервер!!!!! - >>>${questionId}`);
        return await response.json();
    } catch (error) {
        throw new Error(error instanceof Error ? `Ошибка удаления вопроса: ${error.message}` : "Неизвестная ошибка при доступе к БД");
    }
}
    */
