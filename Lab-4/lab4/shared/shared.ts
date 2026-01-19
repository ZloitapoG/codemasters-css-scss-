import { SERVER_CONFIG } from "../quiz/src/config";
import type {IQuestions} from "./types"
// ⚠️ Эта функция дублируется в quiz/src/modules/api.ts - можно вынести в shared модуль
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