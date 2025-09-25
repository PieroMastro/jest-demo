// __tests__/functions.test.js
const { add, capitalize } = require('../src/functions.js');

test('debería sumar dos números correctamente', () => {
  expect(add(1, 2)).toBe(3);
});

