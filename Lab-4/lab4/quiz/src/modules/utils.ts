// ⚠️ Название "msgBee" не очень понятное, лучше "getRandomMessage"
export function getRandomMessage(elemJson) {
    // ✅ Правильный способ получения случайного элемента
    const randomIndex = Math.floor(Math.random() * elemJson.length);
    const randomElement = elemJson[randomIndex];
    return randomElement;
    // 💡 Можно короче в одну строку:
    // return elemJson[Math.floor(Math.random() * elemJson.length)];//трудночитаемо пока что...
}

// ✅ ОТЛИЧНОЕ РЕШЕНИЕ - правильный способ удаления всех обработчиков событий
// Клонирование узла удаляет все addEventListener
export function clearButton(button) {
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
    return newButton;
}
