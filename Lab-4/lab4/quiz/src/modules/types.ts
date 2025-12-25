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