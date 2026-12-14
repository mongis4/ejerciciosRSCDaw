// COMPLETO: no hay que tocarlo. Es la lógica; tú solo escribes los eventos.
const RESIDUOS = [
  { icono: "📰", nombre: "Periódico", tipo: "papel" },
  { icono: "📦", nombre: "Caja de cartón", tipo: "papel" },
  { icono: "✉️", nombre: "Sobre", tipo: "papel" },
  { icono: "🥤", nombre: "Vaso de plástico", tipo: "envases" },
  { icono: "🥫", nombre: "Lata", tipo: "envases" },
  { icono: "🧴", nombre: "Bote de champú", tipo: "envases" },
  { icono: "🍾", nombre: "Botella de cristal", tipo: "vidrio" },
  { icono: "🫙", nombre: "Tarro", tipo: "vidrio" },
];
const $ = (id) => document.getElementById(id);
let puntos = 0;

function marcador() {
  const quedan = $("bandeja").children.length;
  $("puntos").textContent = puntos;
  $("quedan").textContent = quedan;
  if (quedan === 0) $("mensaje").textContent = `¡Bandeja vacía! ${puntos} puntos`;
}

export function nuevaPartida() {
  puntos = 0;
  $("mensaje").textContent = "";
  $("bandeja").innerHTML = "";
  [...RESIDUOS].sort(() => Math.random() - 0.5).forEach((r) => {
    const s = document.createElement("span");
    s.className = "residuo";
    s.textContent = r.icono;
    s.draggable = true;
    s.dataset.tipo = r.tipo;
    s.dataset.nombre = r.nombre;
    $("bandeja").appendChild(s);
  });
  marcador();
}

// Intenta tirar un residuo (elemento) en un contenedor de ese tipo
export function reciclar(residuo, tipo) {
  if (!residuo) return;
  if (residuo.dataset.tipo === tipo) {
    puntos += 10;
    residuo.remove();
    $("mensaje").textContent = "Correcto";
  } else {
    puntos -= 5;
    $("mensaje").textContent = "Ahí no va";
  }
  marcador();
}

export function descartar(residuo) {
  puntos -= 2;
  residuo.remove();
  marcador();
}
