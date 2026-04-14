import Field from '../Field';


test('создание игрового поля 4×4 по умолчанию', () => {
  // Arrange: создаём поле с размером по умолчанию (4)
  const fieldInstance = new Field();

  // Act: вызываем метод без аргументов
  const fieldElement = fieldInstance.gameField();

  // Assert: проверяем количество ячеек
  const cells = fieldElement.querySelectorAll('.cell');
  expect(cells.length).toBe(16); // 4×4 = 16

  // Дополнительные проверки структуры
  const container = document.querySelector('.container');
  expect(container).toBeTruthy();

  const title = document.querySelector('.title');
  expect(title.textContent).toBe('The Goblin Game');
});