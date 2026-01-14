import {
    setAnswer,
    setQuestion,
    createQuestion,
    deleteQuestion,
} from "./src/events";
import { readingQuestions, answerVisible } from "./src/domModules";
import { beforeEach, describe } from "node:test";
import type { ICorrectAnswer, IQuestions } from "../quiz/src/modules/types";
import { setInitListenerCheck, setInitListenerEdit, setInitListenerMinus, setInitListenerPlus } from "./src/utils";
import { icons } from "./src/viki";
const setupDOM = () => {
    document.body.innerHTML = `
  <main> 
  <h1>Вопросы на знание JavaScript</h1>
  <div id = idTitle>
    <div>Загружено вопросов: <span> 2 </span></div>
  </div>
  <div id = id-question></div>
  </main>`;
};
describe("CRUD functions of admin-panel", () => {
    beforeEach(() => {
        setupDOM();
        const mockQuestions: IQuestions[] = [
            {
                id: 1,
                number: "1. ",
                question: "Являются ли комментарии частью DOM?",
                answers: [
                    { id: 1, value: "нет" },
                    { id: 2, value: "да" },
                    { id: 3, value: "уже нет" },
                    { id: 4, value: "есть нюанс.." },
                ],
            },
            {
                id: 2,
                number: "2. ",
                question: "Какой атрибут <script> для сильных и независимых скриптов?",
                answers: [
                    { id: 1, value: "defer" },
                    { id: 2, value: "alt" },
                    { id: 3, value: "async" },
                    { id: 4, value: "class" },
                ],
            },
        ];
        readingQuestions(mockQuestions);
        const mockCorrectAnswer: ICorrectAnswer[] = [
            { id: 1, questionId: 1, answerId: 2 },
            { id: 2, questionId: 2, answerId: 3 },
        ];
        answerVisible(mockCorrectAnswer);
    });

    it("Parametrs for API for editing variants of question", () => {
       

    });
    it("Parametrs for API for editing question and it's answer", () => {
        
    });
    it("Parametrs for API for deleted question ", () => {
        
    });
    it("Parametrs for API for added new question ", () => {
        
    });
});
