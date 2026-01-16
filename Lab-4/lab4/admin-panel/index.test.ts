import {
    setAnswer
} from "./src/events";
import { readingQuestions, answerVisible } from "./src/domModules";
import { ICorrectAnswer, IQuestions, Endpoint, Query } from "../quiz/src/modules/types";
import { icons } from "./src/viki";
jest.mock("./src/api", () => ({
    api: jest.fn(),
    Query: { PUT: "PUT" },
    Endpoint: { editVariant: "variantAnswer" }
}));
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
    let mockApi: jest.Mock;
    beforeEach(() => {
        const apiModule = require("./src/api");
        mockApi = apiModule.api as jest.Mock;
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

        const mockCorrectAnswer: ICorrectAnswer[] = [
            { id: 1, questionId: 1, answerId: 2 },
            { id: 2, questionId: 2, answerId: 3 },
        ];

        readingQuestions(mockQuestions);
        answerVisible(mockCorrectAnswer);
    });

    it("Parametrs for API for editing variants of question", () => {
        const collectionButtons = document.querySelectorAll("button");
        expect(collectionButtons.length).toBe(22);
        const editButtons = Array.from(collectionButtons).filter(btn => btn.innerHTML === icons.innerEdit);
        expect(editButtons.length).toBe(10);
        const buttonID_1 = Array.from(editButtons).filter(el => el.id === "1");
        expect(buttonID_1.length).toBe(5);

        const buttonElement: HTMLButtonElement = buttonID_1[1] as HTMLButtonElement;

        const collectionInput = document.querySelectorAll("input[type=text]");
        expect(collectionInput.length).toBe(8);
        const inputID_1 = Array.from(collectionInput).filter(el => el.id === "1");
        expect(inputID_1.length).toBe(2);

        const inputElement: HTMLInputElement = inputID_1[0] as HTMLInputElement;

        setAnswer(buttonElement);
        expect(mockApi).toHaveBeenCalledTimes(1);

        const [method, endpoint, questionId, answerId, content] = mockApi.mock.calls[0];

        expect(method).toBe("PUT");
        expect(endpoint).toBe("variantAnswer");
        expect(questionId).toBe(1);
        expect(answerId).toBe(1);
        expect(content).toBe("нет");
        expect(questionId).toBe(Number(buttonElement.id));
        expect(answerId).toBe(Number(inputElement.id));
        expect(content).toBe(inputElement.value);
    });

});
