export let entradaActual = {
  dateStart: "",
  dateEnd: "",
  pokeName: "",
  damageDoneTrainer: 0,
  damageRecievedTrainer: 0,
  damageDonePokemon: 0,
  catch: false,
};

export function limpiarEntrada(entrada) {
  entrada.dateStart = "";
  entrada.dateEnd = "";
  entrada.pokeName = "";
  entrada.damageDoneTrainer = 0;
  entrada.damageRecievedTrainer = 0;
  entrada.damageDonePokemon = 0;
  entrada.catch = false;
}

export function pintarHistorico(contenedor, historico) {
  contenedor.querySelectorAll("tbody").forEach((tbody) => tbody.remove());

  historico.forEach((entrada) => {
    const tbody = document.createElement("tbody");
    tbody.innerHTML = `
              <tr>
                <th>${entrada.dateStart}</th>
                <th>${entrada.dateEnd}</th>
                <th>${entrada.pokeName}</th>
                <th>${entrada.damageDoneTrainer}</th>
                <th>${entrada.damageRecievedTrainer}</th>
                <th>${entrada.damageDonePokemon}</th>
                <th>${entrada.catch}</th>
              </tr>
    `;
    contenedor.appendChild(tbody);
  });
}

export function recogerDatos(datos, historico) {
  const entrada = {
    dateStart: datos.dateStart,
    dateEnd: datos.dateEnd,
    pokeName: datos.pokeName,
    damageDoneTrainer: datos.damageDonePokemon,
    damageRecievedTrainer: datos.damageRecievedTrainer,
    damageDonePokemon: datos.damageDonePokemon,
    catch: datos.catch,
  };
  historico.push(entrada);
}
