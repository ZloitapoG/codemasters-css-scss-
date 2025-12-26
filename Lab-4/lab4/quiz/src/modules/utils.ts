export function getRandomMessage<T>(elemArray: readonly T[]): T {
    if (elemArray.length === 0) {
        throw new Error("Массив сообщений пуст");
    }
    const randomIndex = Math.floor(Math.random() * elemArray.length);
    const randomElement = elemArray[randomIndex];
    return randomElement as T;
}
export function clearButton(button: HTMLButtonElement) {
    const newButton = button.cloneNode(true);
    if(!button.parentNode) {throw new Error("Не найден контейнер для кнопки");}
    button.parentNode.replaceChild(newButton, button);
    return newButton as HTMLButtonElement;
}
export function checkElemDOM(selector: HTMLElement | null){
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    if(selector instanceof HTMLDivElement){const El = selector as HTMLDivElement; return El;}
    if(selector instanceof HTMLHeadingElement){const El = selector as HTMLHeadingElement; return El;}
    if(selector instanceof HTMLButtonElement){const El = selector as HTMLButtonElement; return El;}
    if(selector instanceof HTMLSpanElement){const El = selector as HTMLSpanElement; return El;}
    else{throw new Error(`${selector} отновится к другим элементам DOM`);}
}
/*
export function checkDiv(selector: Element | null) {
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    const El = selector as HTMLDivElement
    return El;
}
export function checkHeading(selector: Element | null) {
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    const El = selector as HTMLHeadingElement
    return El;
}
export function checkButton(selector: Element | null) {
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    const El = selector as HTMLButtonElement
    return El;
}
export function checkSpan(selector: Element | null) {
    if (selector === null) { throw new Error(`Не найдены элемент DOM ${selector}`); }
    const El = selector as HTMLSpanElement
    return El;
}*/