export interface IAnswers{
    id: number;
    value: string;
}
export interface IQuestions{
    id: number;
    number: string;
    question: string;
    answers: IAnswers[];
}
export interface IUserAnswers{
    questionId: number;
    answerId: number;
}
export interface ICorrectAnswer{
    id: number;
    questionId: number;
    answerId: number;
}
export const enum Query{
    PATCH = 'PATCH',
    PUT = 'PUT',
    POST = 'POST',
    DELETE = 'DELETE'
}
export const enum Endpoint{
    editQuestion = "questionFormulation",
    editVariant = "variantAnswer",
    addQuestion = "newQuestion",
    delQuestion = "deleteQuestion"
}
export interface IQuery {
    method: Query,
    headers?: HeadersInit,
    body?:BodyInit
}