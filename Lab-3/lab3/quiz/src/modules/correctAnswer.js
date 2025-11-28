const correctAnswers = {

    1: parseInt(process.env.QUIZ_ANSWER_1),
    2: parseInt(process.env.QUIZ_ANSWER_2),
};

function checkAnswer(questionId, userAnswer) {
    return correctAnswers[questionId] === userAnswer;
}

function getCorrectAnswer(questionId, maxAnswers ) {
    return correctAnswers[questionId] || null;
}
module.exports = { checkAnswer, getCorrectAnswer };
