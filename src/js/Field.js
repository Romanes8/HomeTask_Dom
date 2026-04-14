export default class Field {
  constructor(size = 4) {
    this.size = size;
  }

  gameField() {
    const container = document.createElement('div');
    container.classList.add('container');
    container.innerHTML = '<h1 class="title">The Goblin Game</h1>';

    const body = document.querySelector('body');
    if (body) {
      body.prepend(container); // Исправлено: insertBefore → prepend
    }

    const field = document.createElement('div');
    container.appendChild(field);
    field.classList.add('field');

    const size = Math.floor(this.size);
    const cellCount = size > 0 ? size * size : 0; // Обработка отрицательных/нулевых значений

    for (let i = 0; i < cellCount; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      field.appendChild(cell);
    }
    return field;
  }
}