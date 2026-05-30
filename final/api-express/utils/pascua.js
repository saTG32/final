function parsearFechaIso(fechaTexto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaTexto)) {
    return null;
  }

  const [anio, mes, dia] = fechaTexto.split('-').map(Number);
  if (!esFechaValida(anio, mes, dia)) {
    return null;
  }

  return { anio, mes, dia };
}

function formatearFecha(fecha) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function obtenerDiasPascua(festivo) {
  return festivo.diasdepascua ?? festivo.diasPascua ?? 0;
}

/**
 * Calcula el Domingo de Pascua para un año dado
 * Fórmula según el enunciado del parcial
 */
function calcularDomingoPascua(anio) {
  const a = anio % 19;
  const b = anio % 4;
  const c = anio % 7;
  const d = (19 * a + 24) % 30;
  const dias = d + ((2 * b + 4 * c + 6 * d + 5) % 7);

  const domingoPascua = new Date(anio, 2, 15); // 15 de marzo
  domingoPascua.setDate(domingoPascua.getDate() + dias + 7);
  return domingoPascua;
}

/**
 * Traslada una fecha al siguiente lunes si no es lunes (Ley de Puente Festivo)
 */
function siguienteLunes(fecha) {
  const dia = fecha.getDay(); // 0=Dom, 1=Lun, ..., 6=Sab
  if (dia === 1) return new Date(fecha); // Ya es lunes
  const diasHastaLunes = dia === 0 ? 1 : (8 - dia);
  const lunes = new Date(fecha);
  lunes.setDate(lunes.getDate() + diasHastaLunes);
  return lunes;
}

/**
 * Valida si una fecha (año, mes, dia) es válida en el calendario
 */
function esFechaValida(anio, mes, dia) {
  if (anio < 1 || mes < 1 || mes > 12 || dia < 1) return false;
  const fecha = new Date(anio, mes - 1, dia);
  return (
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia
  );
}

/**
 * Obtiene todos los festivos de un año dado la lista de festivos de la BD
 */
function calcularFestivosDelAnio(festivos, anio) {
  const domingoPascua = calcularDomingoPascua(anio);
  const resultado = [];

  for (const f of festivos) {
    let fecha;

    if (f.tipo === 1) {
      fecha = new Date(anio, f.mes - 1, f.dia);

    } else if (f.tipo === 2) {
      const base = new Date(anio, f.mes - 1, f.dia);
      fecha = siguienteLunes(base);

    } else if (f.tipo === 3) {
      fecha = new Date(domingoPascua);
      fecha.setDate(fecha.getDate() + obtenerDiasPascua(f));

    } else if (f.tipo === 4) {
      const base = new Date(domingoPascua);
      base.setDate(base.getDate() + obtenerDiasPascua(f));
      fecha = siguienteLunes(base);
    }

    if (fecha) {
      resultado.push({
        festivo: f.nombre,
        fecha: formatearFecha(fecha),
      });
    }
  }

  resultado.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
  return resultado;
}

module.exports = {
  calcularDomingoPascua,
  siguienteLunes,
  esFechaValida,
  calcularFestivosDelAnio,
  parsearFechaIso,
  formatearFecha,
};
