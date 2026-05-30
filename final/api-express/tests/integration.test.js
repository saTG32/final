const assert = require('assert');
const Module = require('module');

const festivosData = require('../data/festivos');
const { calcularFestivosDelAnio } = require('../utils/pascua');

function mockReqRes(params = {}) {
  const req = { params: { ...params } };
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return { req, res };
}

function mockFestivoModel() {
  const originalLoad = Module._load;
  Module._load = function (request, parent, isMain) {
    if (request.endsWith('festivo.model') || request.includes('models/festivo.model')) {
      return {
        find: async () => festivosData,
      };
    }
    return originalLoad(request, parent, isMain);
  };
  return () => {
    Module._load = originalLoad;
  };
}

async function runControllerTests() {
  const restore = mockFestivoModel();
  delete require.cache[require.resolve('../controllers/festivos.controller')];
  const controller = require('../controllers/festivos.controller');

  try {
    // validar festivo
    {
      const { req, res } = mockReqRes({ fecha: '2024-01-01' });
      await controller.validarFecha(req, res);
      assert.strictEqual(res.statusCode, 200);
      assert.strictEqual(res.body.esFestivo, true);
      assert.strictEqual(res.body.nombre, 'Año nuevo');
    }

    // validar no festivo
    {
      const { req, res } = mockReqRes({ fecha: '2024-01-02' });
      await controller.validarFecha(req, res);
      assert.strictEqual(res.statusCode, 200);
      assert.strictEqual(res.body.esFestivo, false);
      assert.strictEqual(res.body.nombre, null);
    }

    // validar fecha invalida
    {
      const { req, res } = mockReqRes({ fecha: '2024-02-30' });
      await controller.validarFecha(req, res);
      assert.strictEqual(res.statusCode, 400);
    }

    // listar por anio
    {
      const { req, res } = mockReqRes({ anio: '2024' });
      await controller.listarFestivosPorAnio(req, res);
      assert.strictEqual(res.statusCode, 200);
      assert.strictEqual(res.body.length, 19);
      assert.ok(res.body.every(f => f.festivo && f.fecha));
    }

    // anio invalido
    {
      const { req, res } = mockReqRes({ anio: 'abc' });
      await controller.listarFestivosPorAnio(req, res);
      assert.strictEqual(res.statusCode, 400);
    }

    // verificar compatibilidad
    {
      const { req, res } = mockReqRes({ anio: '2024', mes: '1', dia: '1' });
      await controller.verificarFecha(req, res);
      assert.strictEqual(res.statusCode, 200);
      assert.strictEqual(res.body, 'Es Festivo');
    }

    {
      const { req, res } = mockReqRes({ anio: '2024', mes: '1', dia: '2' });
      await controller.verificarFecha(req, res);
      assert.strictEqual(res.body, 'No es festivo');
    }

    console.log('Pruebas de controladores: OK');
  } finally {
    restore();
  }
}

async function runFestivos2024Snapshot() {
  const festivos = calcularFestivosDelAnio(festivosData, 2024);
  const fechasEsperadas = [
    '2024-01-01', // Año nuevo
    '2024-03-28', // Jueves Santo
    '2024-03-29', // Viernes Santo
    '2024-03-31', // Domingo de Pascua
    '2024-12-25', // Navidad
  ];

  for (const fecha of fechasEsperadas) {
    assert.ok(festivos.some(f => f.fecha === fecha), `Falta festivo en ${fecha}`);
  }

  // Ley puente: Reyes 6 ene 2024 es sábado -> lunes 8 ene
  const reyes = festivos.find(f => f.festivo === 'Santos Reyes');
  assert.strictEqual(reyes.fecha, '2024-01-08');

  console.log('Snapshot festivos 2024: OK');
}

async function runConfigTests() {
  const fs = require('fs');
  const path = require('path');

  const postman = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../../postman/Microservicios-Festivos.postman_collection.json'), 'utf8')
  );
  assert.ok(postman.item.length >= 2, 'Postman debe tener carpetas Express y Spring');

  const compose = fs.readFileSync(path.join(__dirname, '../../docker-compose.yml'), 'utf8');
  assert.ok(compose.includes('api-express'), 'docker-compose debe referenciar api-express');
  assert.ok(compose.includes('api-spring'), 'docker-compose debe referenciar api-spring');
  assert.ok(compose.includes('redfestivos'), 'docker-compose debe usar redfestivos');

  const jenkins = fs.readFileSync(path.join(__dirname, '../../Jenkinsfile'), 'utf8');
  assert.ok(jenkins.includes('npm test'), 'Jenkinsfile debe ejecutar npm test');

  console.log('Validacion de archivos de proyecto: OK');
}

(async () => {
  await runControllerTests();
  await runFestivos2024Snapshot();
  await runConfigTests();
  console.log('\nTodas las pruebas integradas Express pasaron.');
})().catch(err => {
  console.error('FALLO:', err.message);
  process.exit(1);
});
