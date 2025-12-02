// ⚠️ Название "msgBee" не очень понятное, лучше "getRandomMessage"
function msgBee(elemJson){
    // ✅ Правильный способ получения случайного элемента
    const randomIndex = Math.floor(Math.random() * elemJson.length);
    const randomElement = elemJson[randomIndex];
    return randomElement;
    // 💡 Можно короче в одну строку:
    // return elemJson[Math.floor(Math.random() * elemJson.length)];
}

// ✅ ОТЛИЧНОЕ РЕШЕНИЕ - правильный способ удаления всех обработчиков событий
// Клонирование узла удаляет все addEventListener
function clearButton(button){
 const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
    return newButton;
}

module.exports = { msgBee, clearButton };
