document.getElementById("id-main").addEventListener("click", operacion);

let operando = "";
const numeros = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

function operacion(event) {
  let resultadoPantalla = Number.parseInt(
    document.getElementById("id-resultado").textContent,
  );
  let value = event.target.id;
  //console.log(value);
  if (!numeros.includes(value)) {
    operando = value;
    //document.getElementById("id-resultado").textContent = operando;
  } else {
    value = Number.parseInt(value);
    if (operando != "") {
      const resultado = operar(
        resultadoPantalla,
        operando,
        Number.parseInt(value),
      );
      document.getElementById("id-resultado").textContent = resultado;
      operando = "";
    } else {
      document.getElementById("id-resultado").textContent = value;
    }
  }
}

function operar(valorPantalla, operando, valorActual) {
  switch (operando) {
    case "+":
      return valorPantalla + valorActual;
      break;
    case "-":
      return valorPantalla - valorActual;
      break;
    case "x":
      return valorPantalla * valorActual;
      break;
    case "/":
      return valorPantalla / valorActual;
  }
}
