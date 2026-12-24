import { getPokemon } from "./http_poke_client.js";
import { VIDA_ENTRENADOR } from "./constants.js";
import { escucharBotones } from "./ui.js";
import {
  pintarHistorico,
  recogerDatos,
  entradaActual,
  limpiarEntrada,
} from "./historic.js";

const contenedor = document.getElementById("contenedor");
const divProgressBar = document.getElementById("progress-bar");
const contenedorHistorico = document.getElementById("historico");

let pokemon = await obtenerPokemonAleatorio();
let vidaPokemon = pokemon.stats[0].base_stat;
let vidaRestantePokemon = null;
let ataquePokemon = pokemon.stats[1].base_stat;
let atacando = false;

let vidaEntrenador = 1000;
const equipoPokemons = [];

const historico = [];

async function obtenerPokemonAleatorio() {
  let numPokedexPokemon = Math.round(Math.random() * 100);
  const pokemon = await getPokemon(numPokedexPokemon);
  return pokemon;
}

async function nuevoPokemon() {
  contenedor.innerHTML = "";
  let imagen = document.createElement("img");
  pokemon = await obtenerPokemonAleatorio();
  imagen.src = pokemon.sprites.front_default;
  imagen.style.width = "10vw";
  vidaRestantePokemon = vidaPokemon;
  contenedor.appendChild(imagen);

  //Barra del pokemon
  divProgressBar.innerHTML = "";
  const div = document.createElement("div");
  div.classList.add("fila-grafico");
  const x = (vidaRestantePokemon * 100) / vidaPokemon;
  div.innerHTML = `<div id="barra-pokemon" class="barra-relleno" style="width: ${x}%"></div>`;
  divProgressBar.appendChild(div);
  const pVida = document.createElement("p");
  pVida.classList.add("pVidaPokemon");
  pVida.textContent = `${x}%`;
  divProgressBar.appendChild(pVida);

  document.getElementById("ataque").textContent = ataquePokemon;
}

//Barra del entrenador
const divProgressBarEntrenador = document.getElementById(
  "progress-bar-entrenador",
);
const divEntrenador = document.createElement("div");
divEntrenador.classList.add("fila-grafico");
const x = (vidaEntrenador / VIDA_ENTRENADOR) * 100;

divEntrenador.innerHTML = `<div id="barra-entrenador" class="barra-relleno" style="width: ${x}%"></div>`;
divProgressBarEntrenador.appendChild(divEntrenador);

//Delegacion de eventos
document.getElementById("botones-accion").addEventListener("click", (event) => {
  const valor = event.target;

  if (!event.target.closest("button")) return;
  if (valor.dataset.target === "escapar") {
    nuevoPokemon();
  }
  if (valor.dataset.target === "atacar") {
    atacar();
  }
});

function pintarDatosBatalla() {
  const barraPokemon = document.getElementById("barra-pokemon");
  const x = (vidaRestantePokemon * 100) / vidaPokemon;
  barraPokemon.style.width = `${x}%`;

  const pVida = document.getElementsByTagName(".pVidaPokemon");

  pVida.textContent = `${x}%`;

  const tamanoBarraEntrenador = (vidaEntrenador / VIDA_ENTRENADOR) * 100;
  const barraEntrenador = document.getElementById("barra-entrenador");
  barraEntrenador.style.width = `${tamanoBarraEntrenador}%`;
}

function comenzarAtaque() {
  if (!atacando) {
    atacando = true;
    entradaActual.dateStart = new Date().toLocaleString("es-ES");
    entradaActual.pokeName = pokemon.name;
  }
}

function atacar() {
  comenzarAtaque();

  let valorAtaque = Number(Math.round(Math.random() * 40));

  vidaRestantePokemon -= valorAtaque;

  entradaActual.damageDoneTrainer += valorAtaque;

  if (comprobarVidaPokemon()) {
    nuevoPokemon();
  } else {
    ataqueDePokemon();
  }
  pintarDatosBatalla();
}

function ataqueDePokemon() {
  vidaEntrenador -= ataquePokemon;
  entradaActual.damageRecievedTrainer += ataquePokemon;
  entradaActual.damageDonePokemon += ataquePokemon;
  pintarDatosBatalla();
}

function comprobarVidaPokemon() {
  if (vidaRestantePokemon <= 0) {
    atacando = false;
    entradaActual.dateEnd = new Date().toLocaleString("es-ES");
    recogerDatos(entradaActual, historico);
    pintarHistorico(contenedorHistorico, historico);
    limpiarEntrada(entradaActual);
    return true;
  }
  return false;
}

function incorporarAteam(pokemon) {
  equipoPokemons.push(pokemon);
}

const historicoPrueba = [
  {
    dateStart: "2026-12-20 10:00:00",
    dateEnd: "2026-12-20 10:15:00",
    pokeName: "Pikachu",
    damageDoneTrainer: 150,
    damageRecievedTrainer: 80,
    damageDonePokemon: 320,
    catch: true,
  },
];

//Inicio
nuevoPokemon();
escucharBotones();
pintarHistorico(contenedorHistorico, historico);
