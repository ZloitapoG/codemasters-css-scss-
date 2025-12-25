export function getRandomMessage<T>(elemJson: readonly T[]):T {
    const randomIndex = Math.floor(Math.random() * elemJson.length);
    const randomElement = elemJson[randomIndex];
    return randomElement;
}
export function clearButton(button: HTMLButtonElement) {
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
    return newButton as HTMLButtonElement;
}
export function checkDiv(selector: Element | null) {
    if(selector===null){throw new Error(`Не найдены элемент DOM ${selector}`);}
    const El = selector as HTMLDivElement
    return El;
}
export function checkHeading(selector: Element | null) {
    if(selector===null){throw new Error(`Не найдены элемент DOM ${selector}`);}
    const El = selector as HTMLHeadingElement
    return El;
}
export function checkButton(selector: Element | null) {
    if(selector===null){throw new Error(`Не найдены элемент DOM ${selector}`);}
    const El = selector as HTMLButtonElement
    return El;
}
export function checkSpan(selector: Element | null) {
    if(selector===null){throw new Error(`Не найдены элемент DOM ${selector}`);}
    const El = selector as HTMLSpanElement
    return El;
}