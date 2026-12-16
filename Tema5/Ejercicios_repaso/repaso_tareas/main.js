const lista = document.getElementById("lista");
const input = document.getElementById("nueva");
const CLAVE = "tareasRepaso";

// ---------- COMPLETAS: no hay que tocarlas ----------
function crearTarea(texto, hecha = false) {
  const li = document.createElement("li");
  li.textContent = texto;
  li.classList.toggle("hecha", hecha);
  lista.appendChild(li);
}

function contar() {
  const total = lista.children.length;
  const hechas = lista.querySelectorAll(".hecha").length;
  document.getElementById("contador").textContent =
    `${hechas} de ${total} hechas`;
}

function cargar() {
  const datos = JSON.parse(localStorage.getItem(CLAVE)) || [];
  datos.forEach((t) => crearTarea(t.texto, t.hecha));
  contar();
}

// ---------- TODO 1 ----------
// Escribir una tarea y pulsar Enter:
//  - si el texto (sin espacios de los lados) está vacío, no hagas nada
//  - si no: crea la tarea con crearTarea(...), vacía el input,
//    guarda (TODO 3) y actualiza el contador
function eventoEscribir() {
  // Escribe aquí tu código
  input.addEventListener("keydown", (event) => {
    let tarea = input.value.trim();
    if (tarea === "") return;
    if (event.key === "Enter") {
      crearTarea(tarea);
      input.value = "";
      guardar();
      contar();
    }
  });
}

// ---------- TODO 2 ----------
// Un solo listener en la lista (las tareas se crean y se borran):
//  - click en una tarea: la marca o desmarca como hecha (clase "hecha")
//  - click derecho en una tarea: la borra, sin que salga el menú del navegador
//  - tras cualquiera de los dos: guarda y actualiza el contador
// Cuidado: si pulsas en el hueco de la lista, no debe pasar nada.
function eventoLista() {
  lista.addEventListener("click", (e) => {
    if (!e.target.matches("li")) return;
    e.target.classList.toggle("hecha");
    guardar();
    contar();
  });
  lista.addEventListener("contextmenu", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    e.preventDefault();
    li.remove();
    guardar();
    contar();
  });
}

// ---------- TODO 3 ----------
// Guarda en localStorage (clave CLAVE) un array con un objeto por tarea:
//   [{ texto: "comprar pan", hecha: false }, ...]
// Pista: recorre los <li> de la lista y conviértelos en objetos (¿qué método sirve?).
function guardar() {
  // Escribe aquí tu código
  const tareas = lista.querySelectorAll("li");
  const array = [];
  tareas.forEach((t) => {
    const tarea = t.textContent;
    const hecha = t.classList.contains("hecha") ? true : false;
    const objetoTarea = { texto: tarea, hecha: hecha };
    array.push(objetoTarea);
  });
  localStorage.setItem(CLAVE, JSON.stringify(array));
}

// ---------- COMPLETO ----------
eventoEscribir();
eventoLista();
cargar();
