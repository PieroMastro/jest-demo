// __tests__/functions.test.js
const { add, capitalize } = require('../src/functions.js');

// Utilizando grupos de pruebas
describe('add', () => {
  test('debería sumar dos números correctamente', () => {
    expect(add(1, 2)).toBe(3);
  });

  test('debería manejar números negativos', () => {
    expect(add(-1, -2)).toBe(-3);
  });
});


describe('capitalize', () => {
  test('debería capitalizar la primera letra de una cadena', () => {
    expect(capitalize('hola')).toBe('Hola');
  });

  test('debería manejar una cadena vacía', () => {
    expect(capitalize('')).toBe('');
  });

  test('debería devolver una cadena vacía si la entrada no es una cadena', () => {
    expect(capitalize(123)).toBe('');
  });
});