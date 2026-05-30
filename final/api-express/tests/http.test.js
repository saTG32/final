const assert = require('assert');
const { spawn } = require('child_process');
const path = require('path');
const { MongoMemoryServer } = require('mongodb-memory-server');

const PORT = 3099;
const BASE = `http://127.0.0.1:${PORT}`;

function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function esperarServicio(maxIntentos = 30) {
  for (let i = 0; i < maxIntentos; i++) {
    try {
      const res = await fetch(`${BASE}/health`);
      if (res.ok) return;
    } catch (_) {
      // servidor aún no listo
    }
    await esperar(1000);
  }
  throw new Error('El servidor Express no respondió a tiempo');
}

async function runHttpTests() {
  const mongod = await MongoMemoryServer.create({
    instance: { launchTimeout: 120000 },
  });
  const mongoUri = mongod.getUri();

  const child = spawn(process.execPath, ['app.js'], {
    cwd: path.join(__dirname, '..'),
    env: {
      ...process.env,
      PORT: String(PORT),
      MONGODB_URI: mongoUri,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let serverLogs = '';
  child.stdout.on('data', d => { serverLogs += d.toString(); });
  child.stderr.on('data', d => { serverLogs += d.toString(); });

  try {
    await esperarServicio();

    const health = await fetch(`${BASE}/health`);
    assert.strictEqual(health.status, 200);

    const festivo = await fetch(`${BASE}/api/festivos/validar/2024-01-01`);
    const festivoJson = await festivo.json();
    assert.strictEqual(festivo.status, 200);
    assert.strictEqual(festivoJson.esFestivo, true);
    assert.strictEqual(festivoJson.nombre, 'Año nuevo');

    const invalida = await fetch(`${BASE}/api/festivos/validar/2024-02-30`);
    assert.strictEqual(invalida.status, 400);

    const lista = await fetch(`${BASE}/api/festivos/2024`);
    const listaJson = await lista.json();
    assert.strictEqual(lista.status, 200);
    assert.strictEqual(listaJson.length, 19);

    const verificar = await fetch(`${BASE}/api/festivos/verificar/2024/1/1`);
    assert.strictEqual(await verificar.json(), 'Es Festivo');

    console.log('Pruebas HTTP Express en vivo: OK');
  } finally {
    child.kill();
    await mongod.stop();
    if (serverLogs.includes('Error')) {
      console.log('Logs del servidor:\n', serverLogs.slice(-500));
    }
  }
}

runHttpTests().catch(err => {
  console.error('FALLO HTTP:', err.message);
  process.exit(1);
});
