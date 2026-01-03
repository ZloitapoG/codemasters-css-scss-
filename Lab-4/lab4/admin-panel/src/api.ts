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
export async function getAnswerData(): Promise<IUserAnswers[]>{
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