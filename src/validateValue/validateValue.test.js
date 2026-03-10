const validateValue = require("./validateValue");

test("Валидация значения", () => {
  expect(validateValue(50)).toBe(true);
}); // 1 аргумент названия теста, 2 callback

// Если необходимо несколько сценариев, то можно использовать describe

describe("validateValue", () => {
  test("Валидация значения", () => {
    expect(validateValue(50)).toBe(true);
  });
  test("Меньше корретного значения", () => {
    expect(validateValue(-1)).toBe(false);
  });
  test("Больше корретного значения", () => {
    expect(validateValue(101)).toBe(false);
  });
  test("Пограниченое значение снизу", () => {
    expect(validateValue(0)).toBe(true);
  });
  test("Пограниченое значение сверху", () => {
    expect(validateValue(100)).toBe(true);
  });
});
