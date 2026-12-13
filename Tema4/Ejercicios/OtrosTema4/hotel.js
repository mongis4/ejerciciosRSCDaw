/* 
Ejercicio 3: el hotel 🏨

Herramientas nuevas: find (dame el objeto que cumple algo) y some (¿hay al menos uno que cumple 
algo? Devuelve true o false).

3a) buscarHabitacion(habitaciones, numero): devuelve la habitación con ese número. Si no existe, devuelve null.
3b) hayLibreConVistas(habitaciones): devuelve true si hay al menos una habitación libre y con vista al mar.
3c) reservar(habitaciones, numero): usa tu función de la 3a y devuelve, en este orden:

si no existe → { ok: false, mensaje: "No existe" }
si está ocupada → { ok: false, mensaje: "Ya ocupada" }
si está libre → la marca como ocupada (ocupada = true) y devuelve { ok: true, mensaje: "Reservada la 201" }, 
con el número que toque.

*/

const habitaciones = [
  { numero: 101, tipo: "individual", vistaMar: false, ocupada: true },
  { numero: 102, tipo: "doble", vistaMar: true, ocupada: false },
  { numero: 201, tipo: "doble", vistaMar: false, ocupada: false },
  { numero: 202, tipo: "suite", vistaMar: true, ocupada: true },
];

function buscarHabitacion(habitaciones, numero) {
  return habitaciones.find((h) => h.numero === numero) ?? null;
}

console.log(buscarHabitacion(habitaciones, 201)); // { numero: 201, tipo: "doble", ... }
console.log(buscarHabitacion(habitaciones, 999)); // null

function hayLibreConVistas(habitaciones) {
  return habitaciones.some((h) => !h.ocupada && h.vistaMar);
}

console.log(hayLibreConVistas(habitaciones)); // true  (la 102)
console.log(hayLibreConVistas([])); // false

function reservar(habitaciones, numero) {
  const habitacion = buscarHabitacion(habitaciones, numero);

  if (habitacion === null) return { ok: false, mensaje: "No existe" };
  if (habitacion.ocupada) return { ok: false, mensaje: "Ya ocupada" };
  habitacion.ocupada = true;
  return { ok: true, mensaje: `Reservada la ${habitacion.numero}` };
}

console.log(reservar(habitaciones, 999)); // { ok: false, mensaje: "No existe" }
console.log(reservar(habitaciones, 101)); // { ok: false, mensaje: "Ya ocupada" }
console.log(reservar(habitaciones, 201)); // { ok: true, mensaje: "Reservada la 201" }
console.log(reservar(habitaciones, 201)); // { ok: false, mensaje: "Ya ocupada" }  ← la segunda vez
