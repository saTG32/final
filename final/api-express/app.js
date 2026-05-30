require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const festivosRoutes = require('./routes/festivos.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', servicio: 'api-festivos' });
});

app.use('/api/festivos', festivosRoutes);

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/festivos')
  .then(async () => {
    console.log('Conectado a MongoDB');
    const { seedFestivos } = require('./utils/seed');
    await seedFestivos();
    app.listen(PORT, () => {
      console.log(`API Festivos corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Error conectando a MongoDB:', err.message);
    process.exit(1);
  });

module.exports = app;
