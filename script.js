function createGame() {
  const secretNumber = Math.floor(Math.random() * 100) + 1; // Произвольное число

  function guess() {
    const input = prompt("Угадай число от 1 до 100");

    // Если нажали "Отмена"
    if (input === null) {
      alert("Игра окончена");
      return;
    }

    const userNumber = Number(input);

    // Если не число
    if (isNaN(userNumber)) {
      alert("Введи число!");
      return guess(); // рекурсия
    }

    // Если больше
    if (userNumber > secretNumber) {
      alert("Загаданное число меньше");
      return guess();
    }

    // Если меньше
    if (userNumber < secretNumber) {
      alert("Загаданное число больше");
      return guess();
    }

    // Если угадал
    alert("Поздравляю, Вы угадали!!!");
  }

  return guess;
}

// запуск игры
const game = createGame();
game();
