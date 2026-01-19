/*
  ❌ - Критично, надо исправлять
  ⚠️ - Не критично, но лучше поправить
  ✅ - Хорошо сделано
  💡 - Подсказка
*/
import { actions } from "./viki";
import { editingAnswer, createQuestion, deleteQuestion, editingQuestion, setAnswer, setQuestion } from "./events";
// ✅ Хорошая идея - generic функция для проверки DOM элементов
// ⚠️ Но сообщение об ошибке не информативное - ${selector} при null выведет просто "null"
// 💡 Лучше: checkElemDOM(selector, "#idTitle") и throw Error(`Не найден: ${selectorName}`)
export function checkElemDOM<T extends HTMLElement>(selector: T | null, selectorName: string): T {
    if (selector === null) { throw new Error(`Не найден элемент DOM ${selectorName}`); }
    return selector;
}

// ⚠️ Сравнение по innerHTML - хрупкое. Если изменится иконка или добавится пробел - сломается.
// 💡 Лучше добавить data-атрибуты: button.dataset.action = 'edit'
// И искать: document.querySelectorAll('button[data-action="edit"]')
export function setInitListenerEdit(buttons: HTMLButtonElement[]) {
    buttons.forEach((button) => {
        const siblings = button.parentElement?.children;
        if (!siblings) { throw new Error('соседей у кнопки нет'); }
        const firstButton = Array.from(siblings).find(el => el instanceof HTMLButtonElement && el.dataset.action === actions.check) as HTMLButtonElement;
        if (!firstButton) { throw new Error("не правильная структура страницы, check кнопка должна быть"); }
        const secondButton = Array.from(siblings).find(el => el instanceof HTMLButtonElement && el.dataset.action === actions.del) as HTMLButtonElement | undefined;
        if (secondButton) {
            button.addEventListener("click", () => {
                button.disabled = true;
                button.classList.remove("button_active");
                editingQuestion(firstButton, secondButton);
            });
        }
        else {
            button.addEventListener("click", () => {
                button.disabled = true;
                button.classList.remove("button_active");
                editingAnswer(firstButton);
            });
        }
    });
}

export function setInitListenerCheck(buttons: HTMLButtonElement[]) {
    buttons.forEach((button) => {
        const siblings = button.parentElement?.children;
        if (!siblings) { throw new Error('соседей у кнопки нет'); }
        const firstButton = Array.from(siblings).find(el => el instanceof HTMLButtonElement && el.dataset.action === actions.edit) as HTMLButtonElement;
        if (!firstButton) { throw new Error("не правильная структура страницы, check кнопка должна быть"); }
        const secondButton = Array.from(siblings).find(el => el instanceof HTMLButtonElement && el.dataset.action === actions.del) as HTMLButtonElement | undefined;
        if (secondButton) {
            button.addEventListener("click", () => {
                button.disabled = false;
                button.classList.remove("button_active");
                setQuestion(firstButton, secondButton);
            });
        }
        else {
            button.addEventListener("click", () => {
                button.disabled = false;
                button.classList.remove("button_active");
                setAnswer(firstButton);
            });
        }
    });
}
export function setInitListenerMinus(buttons: HTMLButtonElement[]) {
    buttons.forEach((button => {
        button.addEventListener("click", () => deleteQuestion(button.id));
    }));
}
export function setInitListenerPlus(buttons: HTMLButtonElement[]) {
    buttons.forEach((button => {
        button.addEventListener("click", () => {
            button.disabled = true;
            button.classList.remove("button_active");
            createQuestion();
        });
    }));
}