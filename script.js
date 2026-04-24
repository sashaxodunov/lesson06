function createGame() {
  const secretNumber = Math.floor(Math.random() * 100) + 1;
  let attempts = 10;

  function guess() {
    const input = prompt(
      `Угадай число от 1 до 100 (осталось попыток: ${attempts})`,
    );

    // Отмена
    if (input === null) {
      alert("Игра окончена. До свидания!");
      return;
    }

    const userNumber = Number(input);

    // Не число
    if (isNaN(userNumber)) {
      alert("Введи число!");
      return guess();
    }

    // Уменьшаем попытки только после валидного ввода
    attempts--;

    // Угадал
    if (userNumber === secretNumber) {
      if (confirm("Поздравляю, Вы угадали!!! Хотели бы сыграть еще?")) {
        return createGame()(); // новое замыкание
      } else {
        alert("Спасибо за игру!");
        return;
      }
    }

    // Попытки закончились
    if (attempts === 0) {
      if (confirm("Попытки закончились, хотите сыграть еще?")) {
        return createGame()();
      } else {
        alert("Спасибо за игру!");
        return;
      }
    }

    // Больше
    if (userNumber > secretNumber) {
      alert(`Загаданное число меньше, осталось попыток ${attempts}`);
      return guess();
    }

    // Меньше
    if (userNumber < secretNumber) {
      alert(`Загаданное число больше, осталось попыток ${attempts}`);
      return guess();
    }
  }

  return guess;
}

// запуск игры
const game = createGame();
game();
