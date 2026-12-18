const secreto = ["rojo", "azul", "verde", "amarillo"];
const intento = ["rojo", "verde", "amarillo", "morado"];

function comprobarCombinacion(secreto, intento) {
  let correctos = 0;
  let descolocados = 0;

  for (let i = 0; i < intento.length; i++) {
    if (intento[i] === secreto[i]) {
      correctos++;
    } else if (secreto.includes(intento[i])) {
      descolocados++;
    }
  }

  return { correctos, descolocados };
}

console.log(comprobarCombinacion(secreto, intento));
