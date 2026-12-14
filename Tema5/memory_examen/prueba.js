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

function filtrar(nick, puntos) {
  const entradas = [
    { nick: "cristiano", puntos: 22 },
    { nick: "messi", puntos: 18 },
    { nick: "neymar", puntos: 15 },
    { nick: "mbappe", puntos: 20 },
    { nick: "haaland", puntos: 17 },
    { nick: "vinicius", puntos: 19 },
    { nick: "modric", puntos: 12 },
    { nick: "pedri", puntos: 14 },
  ];
  entradas.push({ nick: nick, puntos: puntos });
  const ordenadas = [...entradas].sort((a, b) => b.puntos - a.puntos);
  const soloCinco = [...ordenadas].slice(0, 5);
  return soloCinco;
}

const resultadoFiltrar = filtrar("pepon", 55);

resultadoFiltrar.forEach((r) => {
  console.log(`${r.nick} - ${r.puntos}`);
});
