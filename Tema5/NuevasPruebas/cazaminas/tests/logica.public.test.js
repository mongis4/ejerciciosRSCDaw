const { test } = require('node:test');
const assert = require('node:assert/strict');
const { crearTablero, contarVecinas, colocarMinas } = require('../script.js');

test('crearTablero: dimensiones y celdas independientes', () => {
  const t = crearTablero(2, 3);
  assert.equal(t.length, 2);
  assert.ok(t.every(fila => fila.length === 3));
  assert.deepEqual(t[1][2], { mina: false, vecinas: 0, estado: 'oculta' });
  assert.notEqual(t[0][0], t[1][0]);
  assert.notEqual(t[0][0], t[0][1]);
});

test('contarVecinas: cuenta minas contiguas, incluidos bordes', () => {
  const t = crearTablero(3, 3);
  t[0][0].mina = true;
  t[0][2].mina = true;
  assert.equal(contarVecinas(t, 0, 1), 2);
  assert.equal(contarVecinas(t, 1, 1), 2);
  assert.equal(contarVecinas(t, 1, 0), 1);
  assert.equal(contarVecinas(t, 2, 2), 0);
  assert.equal(contarVecinas(t, 0, 0), 0);
});

test('colocarMinas: sin tocar la casilla segura y sin modificar el original', () => {
  const original = crearTablero(3, 3);
  const t = colocarMinas(original, 2, 0, 0, () => 0);
  assert.equal(t[0][0].mina, false);
  assert.equal(t[0][1].mina, true);
  assert.equal(t[0][2].mina, true);
  assert.equal(t.flat().filter(c => c.mina).length, 2);
  assert.equal(t[1][1].vecinas, 2);
  assert.equal(original.flat().filter(c => c.mina).length, 0);
});
