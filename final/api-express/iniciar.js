db = db.getSiblingDB('festivos');

db.festivos.drop();

db.festivos.insertMany([
  { tipo: 1, dia: 1, mes: 1, nombre: 'Año nuevo' },
  { tipo: 1, dia: 1, mes: 5, nombre: 'Día del Trabajo' },
  { tipo: 1, dia: 20, mes: 7, nombre: 'Independencia Colombia' },
  { tipo: 1, dia: 7, mes: 8, nombre: 'Batalla de Boyacá' },
  { tipo: 1, dia: 8, mes: 12, nombre: 'Inmaculada Concepción' },
  { tipo: 1, dia: 25, mes: 12, nombre: 'Navidad' },

  { tipo: 2, dia: 6, mes: 1, nombre: 'Santos Reyes' },
  { tipo: 2, dia: 19, mes: 3, nombre: 'San José' },
  { tipo: 2, dia: 29, mes: 6, nombre: 'San Pedro y San Pablo' },
  { tipo: 2, dia: 15, mes: 8, nombre: 'Asunción de la Virgen' },
  { tipo: 2, dia: 12, mes: 10, nombre: 'Día de la Raza' },
  { tipo: 2, dia: 1, mes: 11, nombre: 'Todos los santos' },
  { tipo: 2, dia: 11, mes: 11, nombre: 'Independencia de Cartagena' },

  { tipo: 3, nombre: 'Jueves Santo', diasdepascua: -3 },
  { tipo: 3, nombre: 'Viernes Santo', diasdepascua: -2 },
  { tipo: 3, nombre: 'Domingo de Pascua', diasdepascua: 0 },

  { tipo: 4, nombre: 'Ascensión del Señor', diasdepascua: 40 },
  { tipo: 4, nombre: 'Corpus Christi', diasdepascua: 61 },
  { tipo: 4, nombre: 'Sagrado Corazón de Jesús', diasdepascua: 68 },
]);

print('Colección festivos inicializada correctamente');
