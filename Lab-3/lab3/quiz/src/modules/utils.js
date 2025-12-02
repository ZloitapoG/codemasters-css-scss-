function getRandomMessage(elemJson){
    const randomIndex = Math.floor(Math.random() * elemJson.length);
    const randomElement = elemJson[randomIndex];
    return randomElement;
}
function clearButton(button){
 const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
    return newButton;
}

module.exports = { getRandomMessage, clearButton };