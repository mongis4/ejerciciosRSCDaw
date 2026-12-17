const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  COLORES, ampliarSecuencia, evaluarEntrada, calcularPuntos, aliasValido, mejorarRanking
} = require('../script.js');

test('ampliarSecuencia: anade un color y no modifica el original', () => {
  const original = ['azul'];
  const nueva = ampliarSecuencia(original, () => 0);
  assert.deepEqual(nueva, ['azul', 'rojo']);
  assert.deepEqual(original, ['azul']);
  assert.notEqual(nueva, original);
});

test('ampliarSecuencia: random cercano a 1 da el ultimo color y se permiten repetidos', () => {
  assert.deepEqual(ampliarSecuencia([], () => 0.99), ['amarillo']);
  assert.deepEqual(ampliarSecuencia(['rojo'], () => 0), ['rojo', 'rojo']);
  assert.ok(ampliarSecuencia(['verde'], Math.random).every(c => COLORES.includes(c)));
});

test('evaluarEntrada: parcial, completa y error', () => {
  const seq = ['rojo', 'azul', 'verde'];
  assert.equal(evaluarEntrada(seq, []), 'parcial');
  assert.equal(evaluarEntrada(seq, ['rojo', 'azul']), 'parcial');
  assert.equal(evaluarEntrada(seq, ['rojo', 'azul', 'verde']), 'completa');
  assert.equal(evaluarEntrada(seq, ['rojo', 'verde']), 'error');
  assert.equal(evaluarEntrada(seq, ['rojo', 'azul', 'verde', 'rojo']), 'error');
});

test('calcularPuntos: formula y bonus sin fallos', () => {
  assert.equal(calcularPuntos(2, 3), 55);
  assert.equal(calcularPuntos(2, 2), 30);
  assert.equal(calcularPuntos(5, 1), 55);
});

test('aliasValido: acepta y rechaza segun la regex', () => {
  assert.equal(aliasValido('Ana_92'), true);
  assert.equal(aliasValido('  Raul  '), true);
  assert.equal(aliasValido('ab'), false);
  assert.equal(aliasValido('9ana'), false);
  assert.equal(aliasValido('a b c'), false);
  assert.equal(aliasValido('abcdefghijklm'), false);
  assert.equal(aliasValido(null), false);
});

test('mejorarRanking: ordena, recorta a 3, respeta empates y no muta', () => {
  const base = [{ nombre: 'a', puntos: 90 }, { nombre: 'b', puntos: 50 }];
  const copia = JSON.parse(JSON.stringify(base));
  assert.deepEqual(mejorarRanking(base, 'c', 70).map(e => e.nombre), ['a', 'c', 'b']);
  assert.deepEqual(base, copia);
  const lleno = [{ nombre: 'a', puntos: 90 }, { nombre: 'b', puntos: 50 }, { nombre: 'c', puntos: 40 }];
  assert.deepEqual(mejorarRanking(lleno, 'd', 60).map(e => e.nombre), ['a', 'd', 'b']);
  assert.deepEqual(mejorarRanking(lleno, 'e', 50).map(e => e.nombre), ['a', 'b', 'e']);
  assert.deepEqual(mejorarRanking(lleno, 'z', 0), lleno);
});
