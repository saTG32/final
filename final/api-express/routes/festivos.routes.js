const express = require('express');
const router = express.Router();
const {
  validarFecha,
  listarFestivosPorAnio,
  verificarFecha,
  obtenerFestivos,
} = require('../controllers/festivos.controller');

router.get('/validar/:fecha', validarFecha);
router.get('/verificar/:anio/:mes/:dia', verificarFecha);
router.get('/obtener/:anio', obtenerFestivos);
router.get('/:anio', listarFestivosPorAnio);

module.exports = router;
