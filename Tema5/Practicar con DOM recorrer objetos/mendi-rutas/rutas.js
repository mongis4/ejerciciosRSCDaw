/* =========================================================
   MENDI RUTAS — Ejercicio de arrays, objetos, DOM y estilos
   ---------------------------------------------------------
   El HTML, el CSS y los datos YA ESTÁN HECHOS.
   Tú completas los TODO de este archivo.

   Organización (la misma que te servirá en cualquier examen):
     1. Referencias al DOM      → hecho
     2. Estado                  → hecho
     3. Funciones de DATOS      → TODO 1-7  (NO tocan el DOM, solo calculan y devuelven)
     4. Funciones de PINTAR     → TODO 8-12 (reciben datos y los meten en el HTML)
     5. refrescar()             → hecho (llama a todo lo de pintar)
     6. EVENTOS                 → TODO 13-19 (cambian el estado y llaman a refrescar)

   Mientras un TODO no esté hecho, su función devuelve un valor
   "vacío" para que la página no explote. Sustituye ese return.

   Orden recomendado: 1 → 2 → 8 → 9 (ya verás tarjetas) → 3 → resto.
   ========================================================= */

/* ---------------------------------------------------------
   1. REFERENCIAS AL DOM (hecho)
   --------------------------------------------------------- */
const listaRutas = document.getElementById("listaRutas");
const contador = document.getElementById("contador");
const estadisticas = document.getElementById("estadisticas");
const graficoProvincias = document.getElementById("graficoProvincias");
const contenedorEtiquetas = document.getElementById("etiquetas");

// Filtros
const filtroTexto = document.getElementById("filtroTexto");
const filtroProvincia = document.getElementById("filtroProvincia");
const filtroDificultad = document.getElementById("filtroDificultad");
const filtroKmMax = document.getElementById("filtroKmMax");
const valorKmMax = document.getElementById("valorKmMax");
const filtroPendientes = document.getElementById("filtroPendientes");
const selectOrden = document.getElementById("orden");
const btnLimpiar = document.getElementById("btnLimpiar");

// Formulario
const formRuta = document.getElementById("formRuta");
const nuevoNombre = document.getElementById("nuevoNombre");
const nuevaProvincia = document.getElementById("nuevaProvincia");
const nuevoKm = document.getElementById("nuevoKm");
const nuevoDesnivel = document.getElementById("nuevoDesnivel");
const nuevaDificultad = document.getElementById("nuevaDificultad");
const nuevasEtiquetas = document.getElementById("nuevasEtiquetas");
const errorForm = document.getElementById("errorForm");

// Ajustes visuales
const rangoTamano = document.getElementById("rangoTamano");
const valorTamano = document.getElementById("valorTamano");
const btnModo = document.getElementById("btnModo");
const btnDestacar = document.getElementById("btnDestacar");

/* ---------------------------------------------------------
   2. ESTADO (hecho)
   Además del array "rutas" (en datos.js), guardamos:
   --------------------------------------------------------- */
let etiquetaActiva = null; // texto de la etiqueta pulsada en los chips, o null si ninguna
let idDestacada = null; // id de la ruta destacada, o null

/* =========================================================
   3. FUNCIONES DE DATOS
   No usan document.* — reciben algo, calculan y DEVUELVEN.
   ========================================================= */

/**
 * TODO 1 ★ — mediaValoraciones(ruta)
 * Recibe UNA ruta y devuelve la media de las notas de sus valoraciones.
 *  - Usa reduce sobre ruta.valoraciones para sumar las notas.
 *    (Ojo: cada elemento es un OBJETO { usuario, nota }, no un número.)
 *  - Si no tiene valoraciones, devuelve 0 (si no, dividirías entre 0 → NaN).
 *  - Devuelve un NÚMERO redondeado a 1 decimal.
 *    Pista: toFixed(1) devuelve un STRING. Piensa en Math.round(x * 10) / 10.
 *
 * Ejemplo: Gorbea (5, 4, 5) → 4.7     Monte Ulia (sin valoraciones) → 0
 */
function mediaValoraciones(ruta) {
  // TODO 1
  if (ruta.valoraciones.length <= 0) return 0;
  let valoraciones = [...ruta.valoraciones];

  let total = valoraciones.reduce((acc, v) => acc + v.nota, 0);
  const totalValoraciones = valoraciones.length;

  return Math.round((total / totalValoraciones) * 10) / 10;
}

/**
 * TODO 2 ★ — desnivelMaximo(lista)
 * Devuelve el desnivel más alto de todas las rutas de la lista (un número).
 *  - Hazlo con reduce (el acumulador es "el mayor visto hasta ahora").
 *  - Si la lista está vacía, devuelve 0.
 *  - Extra: hazlo también con Math.max + map + el operador spread (...).
 *
 * Ejemplo con los datos iniciales → 1200
 */
function desnivelMaximo(lista) {
  // TODO 2
  if (lista.length <= 0) return 0;
  let maximo = lista.reduce((max, r) => Math.max(max, r.desnivel), 0);
  return maximo;
}

/**
 * TODO 3 ★★ — obtenerRutasFiltradas()
 * Devuelve un array NUEVO con las rutas que cumplen TODOS los filtros,
 * ya ordenado según el select "orden".
 *
 *  a) Lee los valores de los filtros AQUÍ DENTRO (no fuera de la función,
 *     o siempre tendrías el valor del principio):
 *       - texto: filtroTexto.value, sin espacios y en minúsculas
 *       - provincia y dificultad: "todas" significa "no filtres"
 *       - km máximos: filtroKmMax.value es un STRING → conviértelo a número
 *       - solo pendientes: filtroPendientes.checked (booleano)
 *       - etiquetaActiva (variable de estado): si no es null, la ruta debe
 *         incluirla en su array etiquetas (pista: includes)
 *
 *  b) Usa UN SOLO filter con todas las condiciones.
 *     Truco: dentro del filter, ve haciendo "if (no cumple) return false;"
 *     y al final "return true;". Es más fácil de leer que un && gigante.
 *
 *  c) Ordena con sort según selectOrden.value:
 *       "nombre"     → a.nombre.localeCompare(b.nombre)
 *       "km"         → de menos a más
 *       "desnivel"   → de más a menos
 *       "valoracion" → por mediaValoraciones, de mejor a peor
 *     Pregunta para pensar: ¿por qué aquí sort NO estropea el array "rutas"?
 *     (Pista: ¿qué devuelve filter?)
 */
function obtenerRutasFiltradas(rutas) {
  // TODO 3

  const texto = filtroTexto.value.trim().toLowerCase();
  const provincia =
    filtroProvincia.value !== "todas" ? filtroProvincia.value : "";
  const dificultad =
    filtroDificultad.value !== "todas" ? filtroDificultad.value : "";
  const kilometrosMax = Number.parseInt(filtroKmMax.value);
  const pendientes = filtroPendientes.checked;
  const ordenPor = selectOrden.value;

  const filtradas = rutas.filter((ruta) => {
    // Control 1: texto
    if (texto !== "" && !ruta.nombre.toLowerCase().includes(texto))
      return false;
    // Control 2: provincia → si hay provincia elegida y no coincide, fuera
    if (provincia !== "" && ruta.provincia !== provincia) return false;
    // Control 3: dificultad → igual que la provincia
    if (dificultad !== "" && ruta.dificultad !== dificultad) return false;
    // Control 4: km → si la ruta tiene MÁS km que el máximo, fuera
    if (ruta.km > kilometrosMax) return false;
    // Control 5: pendientes → si solo quiero pendientes y esta ya está hecha, fuera
    if (pendientes && ruta.hecha) return false;
    // Control 6: etiquetaActiva → si no es null y la ruta no la incluye, fuera
    if (etiquetaActiva !== null && !ruta.etiquetas.includes(etiquetaActiva))
      return false;
    return true; // ha pasado todos los controles
  });
  switch (ordenPor) {
    case "nombre":
      filtradas.sort((a, b) => {
        return a.nombre.localeCompare(b.nombre);
      });
      break;
    case "km":
      filtradas.sort((a, b) => {
        return a.km - b.km;
      });
      break;
    case "desnivel":
      filtradas.sort((a, b) => {
        return b.desnivel - a.desnivel;
      });
      break;
    case "valoracion":
      filtradas.sort((a, b) => {
        return mediaValoraciones(b) - mediaValoraciones(a);
      });
      break;
  }

  return filtradas;
}

/**
 * TODO 4 ★★ — calcularEstadisticas(lista)
 * Devuelve UN OBJETO con este formato exacto:
 *   {
 *     total: 14,           // número de rutas
 *     kmTotales: 151.5,    // suma de km (redondeada a 1 decimal)
 *     desnivelTotal: 8300, // suma de desniveles
 *     hechas: 3,           // cuántas tienen hecha === true
 *     kmMedios: 10.8       // kmTotales / total, 1 decimal (0 si no hay rutas)
 *   }
 *  - Usa reduce para kmTotales y desnivelTotal.
 *  - Para "hechas": filter + length (o reduce sumando 1 cuando toca).
 *  - Reto: calcula kmTotales, desnivelTotal y hechas en UN SOLO reduce
 *    cuyo acumulador sea un objeto { km: 0, desnivel: 0, hechas: 0 }.
 */
function calcularEstadisticas(lista) {
  // TODO 4
  let total = lista.length;
  let kmTotales = lista.reduce((acc, r) => acc + r.km, 0);
  kmTotales = Math.round(kmTotales * 10) / 10;
  let desnivelTotal = lista.reduce((acc, r) => acc + r.desnivel, 0);
  const hechas = lista.filter((r) => r.hecha).length;
  let kmMedios = total > 0 ? kmTotales / total : 0;
  kmMedios = Math.round(kmMedios * 10) / 10;
  return {
    total: total,
    kmTotales: kmTotales,
    desnivelTotal: desnivelTotal,
    hechas: hechas,
    kmMedios: kmMedios,
  };
}

/**
 * TODO 5 ★★ — contarPorProvincia(lista)
 * Devuelve un OBJETO donde cada clave es una provincia y el valor
 * cuántas rutas hay de ella:
 *   { Bizkaia: 4, Gipuzkoa: 5, Araba: 2, Nafarroa: 3 }
 *  - Usa reduce con un objeto vacío {} como valor inicial.
 *  - Para cada ruta: si la clave ya existe, súmale 1; si no, créala a 1.
 *    Pista: acc[ruta.provincia]   (corchetes, porque la clave es una variable)
 */
function contarPorProvincia(lista) {
  // TODO 5
  const conteo = {};
  lista.forEach((ruta) => {
    const provincia = ruta.provincia;
    if (conteo[provincia] === undefined) {
      conteo[provincia] = 1;
    } else {
      conteo[provincia] = conteo[provincia] + 1;
    }
  });

  return conteo;
}

/**
 * TODO 6 ★★ — etiquetasUnicas(lista)
 * Devuelve un array con TODAS las etiquetas sin repetir, ordenado A-Z.
 *   ["acantilado", "bosque", "cascada", "ciudad", ...]
 *  - Recorre cada ruta y, dentro, cada etiqueta (dos bucles anidados).
 *  - Añade al resultado solo si no está ya (includes).
 *  - Versión pro (investiga): flatMap + new Set(...) + spread.
 */
function etiquetasUnicas(lista) {
  // TODO 6
  const etiquetasUnicas = new Set();
  lista.forEach((ruta) => {
    ruta.etiquetas.forEach((e) => etiquetasUnicas.add(e));
  });
  const ordenadas = [...etiquetasUnicas].sort((a, b) => a.localeCompare(b));
  return ordenadas;
}

/**
 * TODO 7 ★ — siguienteId()
 * Devuelve el id que tendría una ruta nueva: el id MÁS ALTO de "rutas" + 1.
 * (No vale rutas.length + 1: si borras la ruta 3, se repetirían ids.)
 * Si no hay rutas, devuelve 1.
 */
function siguienteId() {
  // TODO 7
  const idMax = rutas.reduce((acc, r) => {
    if (r.id > acc) {
      acc = r.id;
    }
    return acc;
  }, 0);
  return idMax + 1;
}

/* =========================================================
   4. FUNCIONES DE PINTAR
   ========================================================= */

/**
 * TODO 8 ★★ — crearTarjetaHTML(ruta, desnivelMax)
 * Devuelve el HTML (STRING) de una tarjeta. La plantilla ya está hecha:
 * tú solo calculas las variables que usa. Rellena cada una:
 *
 *  - claseHecha:   "hecha" si ruta.hecha es true, si no "" (operador ternario)
 *  - claseDestacada: "destacada" si ruta.id === idDestacada, si no ""
 *  - textoBoton:   "↩️ Desmarcar" si está hecha, "✅ Marcar como hecha" si no
 *  - porcentaje:   desnivel de la ruta respecto a desnivelMax, de 0 a 100
 *                  (cuidado con desnivelMax = 0)
 *  - media:        usa mediaValoraciones (TODO 1)
 *  - estrellas:    tantas "★" como la media redondeada, y "☆" hasta 5.
 *                  Pista: "★".repeat(3) → "★★★"
 *  - etiquetasHTML: con map convierte cada etiqueta en
 *                  `<span class="tag">#${etiqueta}</span>` y únelas con join("")
 *
 * Fíjate en data-id="${ruta.id}": así, al pulsar un botón de la tarjeta,
 * podrás saber de qué ruta es (TODO 14).
 */
function crearTarjetaHTML(ruta, desnivelMax) {
  // TODO 8: calcula estas variables (ahora tienen valores de relleno)
  const claseHecha = ruta.hecha ? "hecha" : "";
  const claseDestacada = ruta.id === idDestacada ? "destacada" : "";
  const textoBoton = ruta.hecha ? "↩️ Desmarcar" : "✅ Marcar como hecha";
  const porcentaje =
    desnivelMax > 0 ? (Number.parseInt(ruta.desnivel) * 100) / desnivelMax : 0;
  const media = mediaValoraciones(ruta);
  const estrellas =
    "★".repeat(Math.round(media)) + "☆".repeat(5 - Math.round(media));
  const etiquetasHTML = ruta.etiquetas
    .map((e) => `<span class="tag">#${e}</span>`)
    .join("");

  // Plantilla (no hace falta tocarla)
  return `
        <article class="tarjeta dificultad-${ruta.dificultad} ${claseHecha} ${claseDestacada}" data-id="${ruta.id}">
            <header>
                <h3>${ruta.nombre}</h3>
                <span class="provincia">${ruta.provincia}</span>
            </header>
            <p class="datos">📏 ${ruta.km} km · ⛰️ ${ruta.desnivel} m · ${ruta.dificultad}</p>
            <div class="barra" title="Desnivel relativo">
                <div class="barra-relleno" style="width: ${porcentaje}%"></div>
            </div>
            <p class="valoracion">${estrellas} <small>(${media} · ${ruta.valoraciones.length} votos)</small></p>
            <div class="tags">${etiquetasHTML}</div>
            <div class="valorar">
                <select class="sel-nota">
                    <option value="5">5</option>
                    <option value="4">4</option>
                    <option value="3">3</option>
                    <option value="2">2</option>
                    <option value="1">1</option>
                </select>
                <button type="button" class="btn-valorar">Valorar</button>
            </div>
            <div class="acciones">
                <button type="button" class="btn-hecha">${textoBoton}</button>
                <button type="button" class="btn-borrar" title="Borrar">🗑️</button>
            </div>
        </article>
    `;
}

/**
 * TODO 9 ★ — pintarRutas(lista)
 *  - Si la lista está vacía: mete en listaRutas un
 *    <p class="vacio">No hay rutas con esos filtros.</p>
 *  - Si no: calcula el desnivel máximo de TODAS las rutas (no solo las
 *    filtradas, para que las barras no cambien al filtrar) y usa
 *    map + crearTarjetaHTML + join("") para meterlo en listaRutas.innerHTML.
 *  - Actualiza el texto de "contador":  "5 de 14 rutas"
 */
function pintarRutas(lista) {
  // TODO 9
  contador.textContent = `${lista.length} de ${rutas.length} rutas`;

  if (lista.length === 0) {
    listaRutas.innerHTML = `<p class="vacio">No hay rutas con esos filtros.</p>`;
    return;
  }
  const desnivelMax = desnivelMaximo(rutas);

  listaRutas.innerHTML = lista
    .map((ruta) => crearTarjetaHTML(ruta, desnivelMax))
    .join("");
}

/**
 * TODO 10 ★★ — pintarEstadisticas(lista)
 * Pinta en el <ul id="estadisticas"> un <li> por cada propiedad del objeto
 * que devuelve calcularEstadisticas(lista).
 *  - NO escribas los 5 <li> a mano: recorre el objeto con
 *    Object.entries(stats) → te da pares [clave, valor].
 *  - Usa el objeto "nombresStats" para mostrar un texto bonito por clave.
 *  - Cada <li>: `<li><span>${nombre}</span><strong>${valor}</strong></li>`
 */
const nombresStats = {
  total: "Rutas mostradas",
  kmTotales: "Km totales",
  desnivelTotal: "Desnivel total (m)",
  hechas: "Ya hechas",
  kmMedios: "Km de media",
};

function pintarEstadisticas(lista) {
  // TODO 10
  const resultados = calcularEstadisticas(lista);
  estadisticas.textContent = "";
  Object.entries(resultados).forEach(([clave, valor]) => {
    let li = document.createElement("li");
    li.textContent = `${nombresStats[clave]}: ${valor}`;
    estadisticas.appendChild(li);
  });
}

/**
 * TODO 11 ★★★ — pintarProvincias(lista)
 * Gráfico de barras con contarPorProvincia(lista).
 *  - Si el objeto está vacío, deja el gráfico vacío y sal (return).
 *    Pista: Object.keys(obj).length
 *  - Calcula el valor máximo: Math.max(...Object.values(conteo))
 *  - Para cada [provincia, cantidad] de Object.entries(conteo) genera:
 *      <div class="fila-grafico">
 *          <span>${provincia}</span>
 *          <div class="barra"><div class="barra-relleno" style="width: X%"></div></div>
 *          <b>${cantidad}</b>
 *      </div>
 *    donde X = cantidad / máximo * 100
 *  - Extra: ordena las provincias de más rutas a menos antes de pintar.
 */
function pintarProvincias(lista) {
  // TODO 11
  graficoProvincias.textContent = "";
  const conteo = contarPorProvincia(lista);
  let maxima = 0;
  Object.entries(conteo).forEach(([provincia, cantidad]) => {
    if (cantidad > maxima) maxima = cantidad;
  });

  if (Object.keys(conteo).length === 0) return;
  Object.entries(conteo).forEach(([provincia, cantidad]) => {
    const div = document.createElement("div");

    div.classList.add("fila-grafico");
    const x = (cantidad / maxima) * 100;
    div.innerHTML = `
      <span>${provincia}</span>
        <div class="barra"><div class="barra-relleno" style="width: ${x}%"></div></div>
        <b>${cantidad}</b>
    `;
    graficoProvincias.appendChild(div);
  });
}

/**
 * TODO 12 ★★ — pintarEtiquetas()
 * Pinta los chips de etiquetas en contenedorEtiquetas usando
 * etiquetasUnicas(rutas) (de TODAS las rutas, no solo las filtradas).
 * Cada chip:
 *    <button type="button" class="chip ACTIVA" data-etiqueta="${etiqueta}">#${etiqueta}</button>
 * donde ACTIVA es "activa" si etiqueta === etiquetaActiva
 * , o "" si no.
 */
function pintarEtiquetas() {
  // TODO 12
  const etiquetas = etiquetasUnicas(rutas);

  contenedorEtiquetas.innerHTML = etiquetas
    .map((e) => {
      const activa = e === etiquetaActiva ? "activa" : "";
      return `<button type="button" class="chip ${activa}" data-etiqueta="${e}">#${e}</button>`;
    })
    .join("");
}

/* ---------------------------------------------------------
   5. REFRESCAR (hecho)
   Cada vez que cambie algo (filtros, datos, estado) se llama a esto.
   --------------------------------------------------------- */
function refrescar() {
  const filtradas = obtenerRutasFiltradas(rutas);
  pintarRutas(filtradas);
  pintarEstadisticas(filtradas);
  pintarProvincias(filtradas);
  pintarEtiquetas();
}

/* =========================================================
   6. EVENTOS
   ========================================================= */

// Filtros (hecho): cualquier cambio vuelve a pintar
filtroTexto.addEventListener("input", refrescar);
filtroProvincia.addEventListener("change", refrescar);
filtroDificultad.addEventListener("change", refrescar);
filtroPendientes.addEventListener("change", refrescar);
selectOrden.addEventListener("change", refrescar);
filtroKmMax.addEventListener("input", function () {
  valorKmMax.textContent = filtroKmMax.value;
  refrescar();
});

/**
 * TODO 13 ★ — Botón "Limpiar filtros"
 * Deja todos los filtros como al principio:
 * texto vacío, selects a "todas", km a 30 (y su <span>), checkbox sin marcar,
 * orden a "nombre", etiquetaActiva a null. Después, refrescar().
 */
btnLimpiar.addEventListener("click", function () {
  // TODO 13
  filtroTexto.value = "";
  filtroProvincia.value = "todas";
  filtroDificultad.value = "todas";
  filtroKmMax.value = 30;
  valorKmMax.textContent = 30;
  filtroPendientes.checked = false;
  selectOrden.value = "nombre";
  etiquetaActiva = null;
  refrescar();
});

/**
 * TODO 14 ★★★ — Clicks dentro de las tarjetas (DELEGACIÓN DE EVENTOS)
 * Un solo listener en listaRutas para TODOS los botones de TODAS las tarjetas.
 *  1. Busca la tarjeta pulsada: e.target.closest(".tarjeta")
 *     Si es null (pulsaste fuera de una tarjeta), sal con return.
 *  2. Saca su id: tarjeta.dataset.id  → es STRING, conviértelo a número.
 *  3. Busca la ruta en el array con find.
 *  4. Según el botón pulsado (e.target.classList.contains(...)):
 *       "btn-hecha"   → invierte ruta.hecha  (true ↔ false)
 *       "btn-borrar"  → quita la ruta del array con filter (reasigna "rutas")
 *       "btn-valorar" → lee la nota del <select class="sel-nota"> DE ESA TARJETA
 *                       (tarjeta.querySelector(...)), y añade al array
 *                       ruta.valoraciones el objeto { usuario: "yo", nota }
 *                       (nota como número).
 *  5. refrescar()
 *
 * Pregunta: ¿por qué no puedes poner un addEventListener a cada .btn-hecha
 * al cargar la página? (Pista: innerHTML las destruye y las crea de nuevo.)
 */
listaRutas.addEventListener("click", function (e) {
  // TODO 14

  const tarjeta = e.target.closest(".tarjeta");
  if (e.target.tagName !== "BUTTON") return;
  if (tarjeta === null) return;

  const id = Number(tarjeta.dataset.id);

  const ruta = rutas.find((r) => r.id === id);

  const boton = e.target.classList[0];

  switch (boton) {
    case "btn-hecha":
      ruta.hecha = !ruta.hecha;
      break;
    case "btn-borrar":
      rutas = rutas.filter((r) => r.id !== id);

      break;
    case "btn-valorar":
      const nota = Number(tarjeta.querySelector(".sel-nota").value);
      ruta.valoraciones.push({ usuario: "yo", nota: nota });
      break;
  }
  refrescar();
});

/**
 * TODO 15 ★★ — Clicks en los chips de etiquetas (delegación otra vez)
 *  - Si lo pulsado no es un .chip, sal.
 *  - Lee la etiqueta del atributo data-etiqueta → e.target.dataset.etiqueta
 *  - Si ya era la etiquetaActiva, ponla a null (desactivar). Si no, actívala.
 *  - refrescar()
 */
contenedorEtiquetas.addEventListener("click", function (e) {
  // TODO 15
  if (!e.target.classList.contains("chip")) return;
  const etiqueta = e.target.dataset.etiqueta;
  if (etiquetaActiva === etiqueta) {
    etiquetaActiva = null;
  } else {
    etiquetaActiva = etiqueta;
  }
  refrescar();
});

/**
 * TODO 16 ★★★ — Añadir ruta con el formulario
 *  1. Evita que la página se recargue (e.preventDefault()).
 *  2. Lee y prepara los valores:
 *       - nombre sin espacios sobrantes
 *       - km y desnivel como NÚMEROS
 *       - etiquetas: "cumbre, bosque,  ,vistas" → ["cumbre", "bosque", "vistas"]
 *         Encadena: split(",") → map(trim y minúsculas) → filter(quita vacías)
 *  3. Valida. Si algo falla, pon el mensaje en errorForm y sal:
 *       - el nombre no puede estar vacío
 *       - km tiene que ser mayor que 0
 *       - el desnivel no puede ser negativo ni NaN
 *       - (extra) no puede existir ya una ruta con ese nombre → some()
 *  4. Crea el objeto ruta con TODAS las propiedades (mira datos.js):
 *     id con siguienteId(), valoraciones vacías, hecha false...
 *  5. push al array, limpia errorForm, formRuta.reset() y refrescar().
 */
formRuta.addEventListener("submit", function (e) {
  // TODO 16
  e.preventDefault();
  const nombre =
    nuevoNombre.value.trim() !== "" ? nuevoNombre.value.trim() : "";
  const existeNombre = rutas.some(
    (r) => r.nombre.toLowerCase() === nombre.toLowerCase(),
  );
  if (nombre === "") {
    errorForm.textContent = "El campo nombre debe estar completo";
    return;
  }
  if (existeNombre) {
    errorForm.textContent = "El nombre de la ruta ya existe";
    return;
  }
  const provincia = nuevaProvincia.value;
  const km = nuevoKm.value.trim() !== "" ? Number(nuevoKm.value.trim()) : "";
  if (km === "" || km <= 0) {
    errorForm.textContent = "Introduce una cantidad de Km válida";
    return;
  }
  const desnivel =
    nuevoDesnivel.value.trim() !== "" ? Number(nuevoDesnivel.value.trim()) : "";
  if (desnivel === "" || isNaN(desnivel) || desnivel < 0) {
    errorForm.textContent = "Introduce un desnivel correcto";
    return;
  }
  const dificultad = nuevaDificultad.value;
  const etiquetas = nuevasEtiquetas.value.split(",");
  const arrayEtiquetas = [];
  etiquetas.forEach((e) => {
    const etiqueta = e.trim().toLowerCase();
    if (etiqueta !== "") arrayEtiquetas.push(etiqueta);
  });

  const nextId = siguienteId();
  const nuevaRuta = {
    id: nextId,
    nombre: nombre,
    provincia: provincia,
    km: km,
    desnivel: desnivel,
    dificultad: dificultad,
    etiquetas: arrayEtiquetas,
    valoraciones: [],
    hecha: false,
  };
  rutas.push(nuevaRuta);
  errorForm.textContent = "";
  formRuta.reset();
  refrescar();
});

/**
 * TODO 17 ★ — Slider de tamaño de tarjetas (cambiar una VARIABLE CSS)
 *  - Actualiza el <span id="valorTamano"> con el valor del slider.
 *  - Cambia la variable CSS --ancho-tarjeta del elemento raíz:
 *      document.documentElement.style.setProperty("--ancho-tarjeta", ...)
 *    (no olvides la unidad "px")
 *  Mira en estilos.css dónde se usa esa variable.
 */
rangoTamano.addEventListener("input", function () {
  // TODO 17
  const tamano = rangoTamano.value;
  document.documentElement.style.setProperty("--ancho-tarjeta", `${tamano}px`);
  valorTamano.textContent = tamano;
});

/**
 * TODO 18 ★ — Modo oscuro
 *  - Pon/quita la clase "oscuro" del body con classList.toggle.
 *    toggle DEVUELVE true si la ha puesto y false si la ha quitado.
 *  - Cambia el texto del botón: "☀️ Modo claro" / "🌙 Modo oscuro".
 */
btnModo.addEventListener("click", function () {
  // TODO 18
  const resultado = document.body.classList.toggle("oscuro");
  btnModo.textContent = resultado ? "☀️ Modo claro" : "🌙 Modo oscuro";
});

/**
 * TODO 19 ★★★ — Destacar la mejor valorada (de las que se ven ahora)
 *  1. Coge las rutas filtradas. Si no hay ninguna, sal.
 *  2. Con reduce, quédate con la ruta de mayor mediaValoraciones.
 *     (Aquí el acumulador es una RUTA entera, no un número.)
 *  3. Guarda su id en idDestacada y refrescar() (crearTarjetaHTML ya pone la clase).
 *  4. Busca su tarjeta en el DOM con un selector de atributo:
 *       listaRutas.querySelector(`[data-id="${id}"]`)
 *     y haz scrollIntoView({ behavior: "smooth", block: "center" }).
 *  5. Extra: con setTimeout, quita el destacado a los 3 segundos
 *     (idDestacada = null y refrescar()).
 */
btnDestacar.addEventListener("click", function () {
  // TODO 19
  const filtradas = obtenerRutasFiltradas(rutas);
  if (filtradas.length === 0) return;

  let mejorRuta = filtradas[0];
  let mejorMedia = mediaValoraciones(filtradas[0]);

  filtradas.forEach((r) => {
    const mediaRuta = mediaValoraciones(r);
    if (mediaRuta > mejorMedia) {
      mejorRuta = r;
      mejorMedia = mediaRuta;
    }
  });

  idDestacada = mejorRuta.id;
  setTimeout(() => {
    idDestacada = null;
    refrescar();
  }, 3000);
  refrescar();

  const tarjeta = listaRutas.querySelector(`[data-id="${mejorRuta.id}"]`);
  tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* ---------------------------------------------------------
   ARRANQUE (hecho)
   --------------------------------------------------------- */
refrescar();
