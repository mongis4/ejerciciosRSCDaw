const SIMBOLOS = ["🍎", "🚗", "⚽", "🎸", "🐶", "🌙", "🔑", "🎲"];

function barajar(array) {
  // Escribe aquí tu código
  const simbolosDesordenados = [];
  const agregados = new Map();
  const tamano = SIMBOLOS.length;

  while (simbolosDesordenados.length !== tamano * 2) {
    let aleatorio = Number.parseInt(Math.floor(Math.random() * tamano));

    if (!agregados.has(aleatorio)) {
      agregados.set(aleatorio, 1);
      simbolosDesordenados.push(SIMBOLOS[aleatorio]);
    } else {
      let veces = agregados.get(aleatorio);
      if (veces <= 1) {
        agregados.set(aleatorio, 2);
        simbolosDesordenados.push(SIMBOLOS[aleatorio]);
      }
    }
  }
  return simbolosDesordenados;
}

const barajados = barajar(SIMBOLOS);

console.log("Normales");
SIMBOLOS.forEach((s) => {
  console.log(s);
});

console.log("Desordenados");
barajados.forEach((s) => {
  console.log(s);
});
