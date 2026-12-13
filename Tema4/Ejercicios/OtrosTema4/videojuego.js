const jugadores = [
  { nick: "Zeta", puntos: 30, partidas: 12 },
  { nick: "Alba", puntos: 45, partidas: 15 },
  { nick: "Koldo", puntos: 30, partidas: 10 },
  { nick: "Bea", puntos: 50, partidas: 15 },
  { nick: "Xabi", puntos: 30, partidas: 10 },
];

function ordenarPorPuntos(jugadores) {
  const copiaJugadores = [...jugadores];
  copiaJugadores.sort((a, b) => b.puntos - a.puntos);
  return copiaJugadores;
}

console.log(ordenarPorPuntos(jugadores).map((j) => j.nick));
// ["Bea", "Alba", ...los de 30 en cualquier orden]
console.log(jugadores.map((j) => j.nick));
// ["Zeta", "Alba", "Koldo", "Bea", "Xabi"]  ← el original intacto

function clasificacion(jugadores) {
  return [...jugadores].sort((a, b) => {
    if (a.puntos != b.puntos) return b.puntos - a.puntos;
    if (a.partidas != b.partidas) return a.partidas - b.partidas;
    return a.nick.localeCompare(b.nick, "es");
  });
}

console.log(clasificacion(jugadores).map((j) => j.nick));
// ["Bea", "Alba", "Koldo", "Xabi", "Zeta"]

/* 
Ejercicio 4: la clasificación de un torneo de videojuegos 🎮

Herramienta nueva: sort con comparador, primero con 1 criterio y luego con 2.

4a) ordenarPorPuntos(jugadores): devuelve los jugadores ordenados de más a menos puntos. No puede modificar el array original.
4b) clasificacion(jugadores): lo mismo, pero con desempates:
1- Más puntos primero.
2- Si empatan a puntos, va antes quien haya jugado menos partidas (ha sido más eficiente).
3- Si siguen empatados, por nick en orden alfabético.
*/
