const assert = require('assert');
const {
  calcularFestivosDelAnio,
  calcularDomingoPascua,
  esFechaValida,
  parsearFechaIso,
  formatearFecha,
} = require('../utils/pascua');
const festivosData = require('../data/festivos');

function testDomingoPascua2024() {
  const pascua = calcularDomingoPascua(2024);
  assert.strictEqual(formatearFecha(pascua), '2024-03-31');
}

function testCantidadFestivos() {
  const resultado = calcularFestivosDelAnio(festivosData, 2024);
  assert.strictEqual(resultado.length, 19);
}

function testAnoNuevo() {
  const resultado = calcularFestivosDelAnio(festivosData, 2024);
  const anoNuevo = resultado.find(f => f.festivo === 'Año nuevo');
  assert.ok(anoNuevo);
  assert.strictEqual(anoNuevo.fecha, '2024-01-01');
}

function testFechaInvalida() {
  assert.strictEqual(parsearFechaIso('2024-02-30'), null);
  assert.strictEqual(parsearFechaIso('2024-13-01'), null);
  assert.strictEqual(parsearFechaIso('fecha-mala'), null);
}

function testFechaValida() {
  assert.ok(esFechaValida(2024, 2, 29));
  assert.ok(!esFechaValida(2023, 2, 29));
}

testDomingoPascua2024();
testCantidadFestivos();
testAnoNuevo();
testFechaInvalida();
testFechaValida();

console.log('Todas las pruebas de festivos pasaron correctamente.');
