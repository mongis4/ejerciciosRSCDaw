function crearTablero(filas, columnas) {
  // TODO 1
  const tablero = [];

  for (let f = 0; f < filas; f++) {
    const fila = [];
    for (let c = 0; c < columnas; c++) {
      fila.push({ mina: false, vecinas: 0, estado: "oculta" });
    }
    tablero.push(fila);
  }
  return tablero;
}

function contarVecinas(tablero, f, c) {
  // TODO 2
  let totalMinas = 0;

  for (let movFila = -1; movFila <= 1; movFila++) {
    for (let movColumna = -1; movColumna <= 1; movColumna++) {
      if (movFila === 0 && movColumna === 0) continue;
      const filaVecina = f + movFila;
      const columnaVecina = c + movColumna;

      if (movFila === 0 && movColumna === 0) continue; //misma casilla que la elegida
      if (
        //si se sale del trablero
        filaVecina < 0 ||
        filaVecina >= tablero.length ||
        columnaVecina < 0 ||
        columnaVecina >= tablero[0].length
      ) {
        continue;
      }
      const casilla = tablero[filaVecina][columnaVecina];
      if (casilla.mina === true) {
        totalMinas++;
      }
    }
  }

  return totalMinas;
}

const tablero = crearTablero(5, 5);

//tablero[3][3].mina = true;

function colocarMinas(
  tablero,
  cantidad,
  filaSegura,
  colSegura,
  random = Math.random,
) {
  // TODO 3
  const copiaTablero = [...tablero];
  let copiaCantidad = cantidad;
  const casillaSegura = tablero[filaSegura][colSegura];
  copiaTablero[3][3].mina = true;
  while (copiaCantidad !== 0) {
    const fila = Math.floor(tablero.length * random());
    const col = Math.floor(tablero.length * random());

    const casilla = copiaTablero[fila][col];
    if (casilla !== casillaSegura && casilla.mina !== true) {
      casilla.mina = true;
      copiaCantidad--;
    }
  }
  return copiaTablero;
}

const tableroNuevo = colocarMinas(tablero, 22, 3, 4);
console.log(contarVecinas(tableroNuevo, 3, 4));
