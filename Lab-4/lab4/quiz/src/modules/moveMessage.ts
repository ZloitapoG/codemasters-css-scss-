export const enum Move{
  Start = "Начинаем!",
  Answer = "Ответить",
  Finish = "Завершить",
  Next = "Дальше"
}
export const enum startEnd{
  Start = "Время показать что ты знаешь!",
  ErrorUPQuestions = "Ошибка загрузки квиза :(",
  Finish = "Отличная работа!",
  NotFoundQuestion = "Вопрос не найден"
}
export const wrongMessage = [
  "Почти, но не совсем!",
  "Не-а! Но ты близко",
  "Близко, но не то!",
  "Мимо!",
  "Ещё одна попытка?"
] as const;
export const correctMessage=[
  "Верно!",
  "Правильно!",
  "Точно!",
  "Именно так!",
  "Бинго!"
] as const;
