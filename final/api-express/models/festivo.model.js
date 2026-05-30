const mongoose = require('mongoose');

const festivoSchema = new mongoose.Schema({
  tipo: {
    type: Number,
    required: true,
    enum: [1, 2, 3, 4],
    // 1: Fijo, 2: Puente festivo, 3: Pascua, 4: Pascua + Puente
  },
  dia: { type: Number, default: null },
  mes: { type: Number, default: null },
  nombre: { type: String, required: true },
  diasdepascua: { type: Number, default: null },
});

module.exports = mongoose.model('Festivo', festivoSchema, 'festivos');
