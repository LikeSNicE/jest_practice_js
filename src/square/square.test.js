const square = require("./square");

describe("square", () => {
  let mocketValue;

  // Перед каждым
  beforeEach(() => {
    // Добавить в БД
  });
  // Один раз перед всеми тестами
  beforeAll(() => {});

  test("корреткное значение", () => {
    // expect(square(2)).toBe(4);
    // expect(square(2)).toBeLessThan(5);
    // expect(square(2)).toBeGreaterThan(3);
    // expect(square(2)).not.toBeUndefined()
    const spyMathPow = jest.spyOn(Math, "pow");
    square(2);
    expect(spyMathPow).toHaveBeenCalledTimes(1);
  });

  test("корреткное значение", () => {
    const spyMathPow = jest.spyOn(Math, "pow");
    square(1);
    expect(spyMathPow).toHaveBeenCalledTimes(0);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  afterAll(() => {});
});
