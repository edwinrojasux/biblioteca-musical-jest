const {
  sumArray,
  countWords,
  findMax,
  isDivisible
} = require("../functions");

// Pruebas de sumArray
describe("sumArray", () => {
  test("Suma números positivos", () => {
    expect(sumArray([1, 2, 3, 4])).toBe(10);
  });

  test("Suma números negativos", () => {
    expect(sumArray([-1, -2, -3])).toBe(-6);
  });

  test("Retorna 0 con un arreglo vacío", () => {
    expect(sumArray([])).toBe(0);
  });

  test("Suma números incluyendo el cero", () => {
    expect(sumArray([0, 4, 6])).toBe(10);
  });
});

// Pruebas de countWords
describe("countWords", () => {
  test("Cuenta palabras de una cadena normal", () => {
    expect(countWords("Hola mundo esto es una prueba")).toBe(6);
  });

  test("Ignora espacios al inicio y al final", () => {
    expect(countWords("  Hola mundo  ")).toBe(2);
  });

  test("Retorna 0 con una cadena vacía", () => {
    expect(countWords("")).toBe(0);
  });

  test("Ignora espacios consecutivos entre palabras", () => {
    expect(countWords("Hola   mundo")).toBe(2);
  });
});

// Pruebas de findMax
describe("findMax", () => {
  test("Encuentra el máximo entre números positivos", () => {
    expect(findMax([5, 2, 9, 3])).toBe(9);
  });

  test("Encuentra el máximo entre números negativos", () => {
    expect(findMax([-5, -2, -9])).toBe(-2);
  });

  test("Retorna null con un arreglo vacío", () => {
    expect(findMax([])).toBeNull();
  });

  test("Encuentra el máximo cuando todos son iguales", () => {
    expect(findMax([4, 4, 4])).toBe(4);
  });
});

// Pruebas de isDivisible
describe("isDivisible", () => {
  test("Identifica números divisibles", () => {
    expect(isDivisible(10, 2)).toBe(true);
  });

  test("Identifica números no divisibles", () => {
    expect(isDivisible(10, 3)).toBe(false);
  });

  test("Retorna un mensaje al dividir entre cero", () => {
    expect(isDivisible(10, 0)).toBe(
      "No se puede dividir entre cero"
    );
  });

  test("Verifica la divisibilidad con números negativos", () => {
    expect(isDivisible(-10, -2)).toBe(true);
  });
});