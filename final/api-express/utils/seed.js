const Festivo = require('../models/festivo.model');
const festivosData = require('../data/festivos');

async function seedFestivos() {
  const count = await Festivo.countDocuments();
  if (count === 0) {
    await Festivo.insertMany(festivosData);
    console.log(`Datos de festivos sembrados en MongoDB (${festivosData.length} registros)`);
  }
}

module.exports = { seedFestivos, festivosData };
