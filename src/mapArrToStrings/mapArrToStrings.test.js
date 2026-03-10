const mapArrToStrings = require("./mapArrToStrings");

// Чтобы проверить содержимое то пишется toEqual
describe("validateValue", () => {
  test("Корреткное значение", () => {
    expect(mapArrToStrings([1, 2, 3])).toEqual(["1", "2", "3"]);
  });
  test("Мешанина", () => {
    expect(mapArrToStrings([1, 2, 3, null, undefined, "sdadad"])).toEqual([
      "1",
      "2",
      "3",
    ]);
  });
  test("Пустой массив", () => {
    expect(mapArrToStrings([])).toEqual([]);
  });
  test("Отрицание", () => {
    expect(mapArrToStrings([1, 2, 3])).not.toEqual([1, 2, 3, 4]);
  });
});
