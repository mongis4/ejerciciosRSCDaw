/* let MAX_RANKING = 3;

const ranking = [
  { nombre: "Ana", puntos: 100 },
  { nombre: "Luis", puntos: 80 },
  { nombre: "Marta", puntos: 50 },
];

const nombre = "Pepe";
const puntos = 80;

function mejorarRanking(ranking, nombre, puntos) {
  // TODO 5
  const copiaRanking = [...ranking];
  if (puntos <= 0) return copiaRanking;
  copiaRanking.push({ nombre: nombre, puntos: puntos });
  copiaRanking.sort((a, b) => b.puntos - a.puntos);
  return copiaRanking.slice(0, 3);
}

const resultado = mejorarRanking(ranking, nombre, puntos);

resultado.forEach((j) => {
  console.log(`${j.nombre} - ${j.puntos}`);
}); */

const REGEX_ALIAS = /^[A-Za-z][A-Za-z0-9_]{2,11}$/;

const texto = "Ana_92";

function aliasValido(texto) {
  // TODO 4
  if (typeof texto !== "string") return false;
  const valido = REGEX_ALIAS.test(texto.trim());
  return valido;
}

console.log(aliasValido(texto));

/* const secuencia = ["rojo", "azul", "verde", "amarillo"];

const miEntrada = ["rojo", "azul", "verde", "amarillo"];

function evaluarEntrada(secuencia, entrada) {
  // TODO 2
  const copiaSecuencia = [...secuencia];
  const copiaEntrada = [...entrada];

  if (copiaSecuencia.length !== copiaEntrada.length) {
    return "parcial";
  }
  for (let i = 0; i < copiaEntrada.length; i++) {
    if (copiaSecuencia[i] !== copiaEntrada[i]) {
      return "error";
    }
  }
  return "completa";
}

console.log(evaluarEntrada(secuencia, miEntrada)); */

/* const COLORES = ["rojo", "azul", "verde", "amarillo"];
let secuencia = [];

function ampliarSecuencia(secuencia, random = Math.random) {
  // TODO 1
  const arrayNuevo = [...secuencia];
  const pos = Math.floor(random() * COLORES.length);
  arrayNuevo.push(COLORES[pos]);
  return arrayNuevo;
}

ampliarSecuencia(secuencia);
console.log(secuencia);
ampliarSecuencia(secuencia);
ampliarSecuencia(secuencia);
console.log(secuencia);
for (let i = 0; i < 10; i++) {
  ampliarSecuencia(secuencia);
}
console.log(ampliarSecuencia(secuencia)); */
