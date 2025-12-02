
const correctAnswers = {
    1: parseInt(process.env.QUIZ_ANSWER_1),
    2: parseInt(process.env.QUIZ_ANSWER_2),
};

/*  ❌ Это не то что требовалось. Требовалось наличие Backend и квиз должен взаимодействовать с ним при помощи запросов. У тебя же проверка происходит непосредственно на фронте. */
function checkAnswer(questionId, userAnswer) {
    return correctAnswers[questionId] === userAnswer;
}

// ⚠️ Параметр maxAnswers не используется, можно удалить
function getCorrectAnswer(questionId, maxAnswers ) {
    return correctAnswers[questionId] || null;
}

module.exports = { checkAnswer, getCorrectAnswer };
