const jugadores = [
  { nombre: "Ane", puntos: 12, faltas: 2 },
  { nombre: "Jon", puntos: 4, faltas: 5 },
  { nombre: "Mikel", puntos: 18, faltas: 1 },
  { nombre: "Laia", puntos: 10, faltas: 3 },
  { nombre: "Peio", puntos: 0, faltas: 5 },
];

function puntosTotales(jugadores) {
  return jugadores.reduce((acc, j) => acc + j.puntos, 0);
}

function eliminados(jugadores) {
  return jugadores.filter((j) => j.faltas >= 5).map((j) => j.nombre);
  /* const nombres = [];
  jugadores.forEach((j) => {
    if (j.faltas >= 5) {
      nombres.push(j.nombre);
    }
  });
  return nombres; */
}

console.log(puntosTotales(jugadores)); // 44
console.log(puntosTotales([])); // 0

console.log(eliminados(jugadores)); // ["Jon", "Peio"]
console.log(eliminados([])); // []
