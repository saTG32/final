const Festivo = require('../models/festivo.model');
const { esFechaValida, calcularFestivosDelAnio, parsearFechaIso } = require('../utils/pascua');

/**
 * GET /api/festivos/validar/:fecha
 * Valida si una fecha (YYYY-MM-DD) es festiva.
 */
async function validarFecha(req, res) {
  const { fecha } = req.params;
  const partes = parsearFechaIso(fecha);

  if (!partes) {
    return res.status(400).json({ error: 'Fecha inválida. Use formato YYYY-MM-DD' });
  }

  const { anio, mes, dia } = partes;

  if (!esFechaValida(anio, mes, dia)) {
    return res.status(400).json({ error: 'Fecha inválida' });
  }

  try {
    const festivos = await Festivo.find();
    const festivosDelAnio = calcularFestivosDelAnio(festivos, anio);
    const festivoEncontrado = festivosDelAnio.find(f => f.fecha === fecha);

    return res.status(200).json({
      fecha,
      esFestivo: Boolean(festivoEncontrado),
      nombre: festivoEncontrado ? festivoEncontrado.festivo : null,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/**
 * GET /api/festivos/:anio
 * Retorna todos los festivos calculados para el año.
 */
async function listarFestivosPorAnio(req, res) {
  const anioNum = parseInt(req.params.anio, 10);

  if (Number.isNaN(anioNum) || anioNum < 1 || anioNum > 9999) {
    return res.status(400).json({ error: 'Año inválido' });
  }

  try {
    const festivos = await Festivo.find();
    const festivosDelAnio = calcularFestivosDelAnio(festivos, anioNum);
    return res.status(200).json(festivosDelAnio);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/**
 * GET /api/festivos/verificar/:anio/:mes/:dia
 * Compatibilidad con examen anterior.
 */
async function verificarFecha(req, res) {
  const { anio, mes, dia } = req.params;
  const anioNum = parseInt(anio, 10);
  const mesNum = parseInt(mes, 10);
  const diaNum = parseInt(dia, 10);

  if (!esFechaValida(anioNum, mesNum, diaNum)) {
    return res.status(200).json('Fecha No valida');
  }

  try {
    const festivos = await Festivo.find();
    const festivosDelAnio = calcularFestivosDelAnio(festivos, anioNum);
    const fechaBuscada = `${anioNum}-${String(mesNum).padStart(2, '0')}-${String(diaNum).padStart(2, '0')}`;
    const esFestivo = festivosDelAnio.some(f => f.fecha === fechaBuscada);

    return res.status(200).json(esFestivo ? 'Es Festivo' : 'No es festivo');
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/**
 * GET /api/festivos/obtener/:anio
 * Compatibilidad con examen anterior.
 */
async function obtenerFestivos(req, res) {
  req.params.anio = req.params.anio;
  return listarFestivosPorAnio(req, res);
}

module.exports = {
  validarFecha,
  listarFestivosPorAnio,
  verificarFecha,
  obtenerFestivos,
};
