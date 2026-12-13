"use strict";

/* =====================================================================
   Zona de pruebas · MoviRent
   Abre tests.html en el navegador. No necesitas tocar este archivo.
   ===================================================================== */

// ---------- Utilidades del mini-framework ----------
function copia(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function iguales(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function datos() {
  return copia(vehiculosIniciales);
}

function porCodigo(lista, codigo) {
  return lista.find((v) => v.codigo === codigo);
}

// Lanza un error si la función todavía no devuelve nada (TODO sin hacer)
function exige(resultado) {
  if (resultado === undefined) throw new Error("La función no devuelve nada (¿TODO sin hacer?)");
  return resultado;
}

function ids(lista) {
  return Array.isArray(lista) ? lista.map((v) => v.id) : lista;
}

const bloques = [];

function bloque(nombre, puntos, casos) {
  bloques.push({ nombre, puntos, casos });
}

// caso(descripcion, () => valorObtenido, valorEsperado)
function caso(descripcion, obtener, esperado) {
  return { descripcion, obtener, esperado };
}

// ---------- 3.1 calcularKmTotales ----------
bloque("3.1 calcularKmTotales()", 0.5, [
  caso("Viajes de B-01 → 13", () => calcularKmTotales(datos()[0].viajes), 13),
  caso("Array vacío → 0", () => calcularKmTotales([]), 0),
  caso("2.1 + 0.2 → 2.3 (redondeo a 2 decimales)",
    () => calcularKmTotales([{ minutos: 5, km: 2.1 }, { minutos: 3, km: 0.2 }]), 2.3),
  caso("No modifica el array recibido", () => {
    const v = datos()[0].viajes;
    exige(calcularKmTotales(v));
    return v;
  }, vehiculosIniciales[0].viajes),
]);

// ---------- 3.2 crearVehiculo ----------
const ERR_CODIGO = { creado: false, mensaje: "El código es obligatorio", vehiculo: null };
const ERR_TIPO = { creado: false, mensaje: "Tipo de vehículo no válido", vehiculo: null };
const ERR_TARIFA = { creado: false, mensaje: "La tarifa debe ser mayor que cero", vehiculo: null };
const ERR_REPETIDO = { creado: false, mensaje: "El código ya existe", vehiculo: null };

bloque("3.2 crearVehiculo()", 1.25, [
  caso("Código solo con espacios", () => crearVehiculo(datos(), "   ", "bici", 0.1), ERR_CODIGO),
  caso("Orden: código vacío y tipo inválido → error de código",
    () => crearVehiculo(datos(), "", "coche", 0), ERR_CODIGO),
  caso("Tipo 'coche' no válido", () => crearVehiculo(datos(), "C-01", "coche", 0.1), ERR_TIPO),
  caso("Tipo vacío no válido", () => crearVehiculo(datos(), "C-01", "", 0.1), ERR_TIPO),
  caso("Tarifa 0", () => crearVehiculo(datos(), "B-09", "bici", 0), ERR_TARIFA),
  caso("Tarifa negativa", () => crearVehiculo(datos(), "B-09", "bici", -1), ERR_TARIFA),
  caso("Tarifa NaN", () => crearVehiculo(datos(), "B-09", "bici", NaN), ERR_TARIFA),
  caso("Código repetido con minúsculas y espacios ' b-01 '",
    () => crearVehiculo(datos(), " b-01 ", "bici", 0.1), ERR_REPETIDO),
  caso("Vehículo correcto: id 5, código en mayúsculas y sin espacios",
    () => crearVehiculo(datos(), "  b-03 ", "bici", 0.12),
    {
      creado: true,
      mensaje: "Vehículo creado correctamente",
      vehiculo: {
        id: 5, codigo: "B-03", tipo: "bici", bateria: 100,
        tarifaMinuto: 0.12, viajes: [], estado: "disponible",
      },
    }),
  caso("Array vacío → id 1",
    () => crearVehiculo([], "M-02", "moto", 0.3).vehiculo.id, 1),
  caso("id = mayor id + 1 aunque el array esté desordenado",
    () => crearVehiculo([{ id: 7, codigo: "X" }, { id: 2, codigo: "Y" }], "Z", "moto", 1).vehiculo.id, 8),
  caso("No modifica el array recibido", () => {
    const lista = datos();
    exige(crearVehiculo(lista, "B-07", "bici", 0.1));
    return lista.length;
  }, 4),
]);

// ---------- 3.3 validarViaje ----------
bloque("3.3 validarViaje()", 1.25, [
  caso("Vehículo en taller",
    () => validarViaje(datos()[2], { minutos: 10, km: 1 }),
    { valido: false, mensaje: "El vehículo no está disponible", bateriaRestante: null }),
  caso("Minutos 0",
    () => validarViaje(datos()[0], { minutos: 0, km: 1 }),
    { valido: false, mensaje: "Los minutos deben ser un número entero mayor que cero", bateriaRestante: null }),
  caso("Minutos con decimales (12.5)",
    () => validarViaje(datos()[0], { minutos: 12.5, km: 1 }),
    { valido: false, mensaje: "Los minutos deben ser un número entero mayor que cero", bateriaRestante: null }),
  caso("Km negativos",
    () => validarViaje(datos()[0], { minutos: 10, km: -1 }),
    { valido: false, mensaje: "Los kilómetros no pueden ser negativos", bateriaRestante: null }),
  caso("Orden: taller + minutos 0 → error de disponibilidad",
    () => validarViaje(datos()[2], { minutos: 0, km: -5 }).mensaje, "El vehículo no está disponible"),
  caso("Bici 80 % con 35 km → quedan exactamente 10 % (válido)",
    () => validarViaje(datos()[0], { minutos: 90, km: 35 }),
    { valido: true, mensaje: "Viaje válido", bateriaRestante: 10 }),
  caso("Bici 80 % con 35.5 km → quedarían 9 % (no válido)",
    () => validarViaje(datos()[0], { minutos: 90, km: 35.5 }),
    { valido: false, mensaje: "Batería insuficiente para este viaje", bateriaRestante: null }),
  caso("Patinete 45 % con 11 km → quedan 12 %",
    () => validarViaje(datos()[1], { minutos: 30, km: 11 }),
    { valido: true, mensaje: "Viaje válido", bateriaRestante: 12 }),
  caso("Moto 100 % con 2.35 km → 90.6 (redondeo)",
    () => validarViaje({ ...datos()[2], estado: "disponible", bateria: 100 }, { minutos: 5, km: 2.35 }).bateriaRestante,
    90.6),
  caso("0 km es válido y no gasta batería",
    () => validarViaje(datos()[1], { minutos: 5, km: 0 }),
    { valido: true, mensaje: "Viaje válido", bateriaRestante: 45 }),
  caso("No modifica el vehículo", () => {
    const v = datos()[1];
    exige(validarViaje(v, { minutos: 30, km: 11 }));
    return v;
  }, vehiculosIniciales[1]),
]);

// ---------- 3.4 calcularPrecio ----------
const bici = () => datos()[0];
const patinete = () => datos()[1];
const moto = () => datos()[2];

bloque("3.4 calcularPrecio()", 1, [
  caso("Bici 30 min, 5 km → 4", () => calcularPrecio(bici(), { minutos: 30, km: 5 }), 4),
  caso("Patinete 10 min, 2.5 km → 2.5", () => calcularPrecio(patinete(), { minutos: 10, km: 2.5 }), 2.5),
  caso("Bici exactamente 60 min → 7", () => calcularPrecio(bici(), { minutos: 60, km: 10 }), 7),
  caso("Bici 61 min → 7.05 (el minuto 61 a mitad de precio)",
    () => calcularPrecio(bici(), { minutos: 61, km: 10 }), 7.05),
  caso("Exactamente 20 km → sin recargo (4)", () => calcularPrecio(bici(), { minutos: 30, km: 20 }), 4),
  caso("20.5 km → recargo 10 % (4.4)", () => calcularPrecio(bici(), { minutos: 30, km: 20.5 }), 4.4),
  caso("Moto 90 min, 25 km → 28.05", () => calcularPrecio(moto(), { minutos: 90, km: 25 }), 28.05),
  caso("Moto 1 min, 0 km → 3.3 (seguro incluido)", () => calcularPrecio(moto(), { minutos: 1, km: 0 }), 3.3),
  caso("Devuelve un number, no un string",
    () => typeof calcularPrecio(bici(), { minutos: 33, km: 1 }), "number"),
]);

// ---------- 3.5 filtrarVehiculos ----------
bloque("3.5 filtrarVehiculos() · funcionamiento", 0.75, [
  caso("Código contiene 'b-' → [1, 4]", () => ids(filtrarVehiculos(datos(), "codigo", "b-")), [1, 4]),
  caso("Código '  m-0 ' con espacios → [3]", () => ids(filtrarVehiculos(datos(), "codigo", "  m-0 ")), [3]),
  caso("Tipo 'BICI' → [1, 4]", () => ids(filtrarVehiculos(datos(), "tipo", "BICI")), [1, 4]),
  caso("Tipo 'bi' (no exacto) → []", () => ids(filtrarVehiculos(datos(), "tipo", "bi")), []),
  caso("Estado 'Taller' → [3]", () => ids(filtrarVehiculos(datos(), "estado", "Taller")), [3]),
  caso("Sin resultados → []", () => ids(filtrarVehiculos(datos(), "codigo", "zzz")), []),
  caso("Texto vacío → todos", () => ids(filtrarVehiculos(datos(), "tipo", "   ")), [1, 2, 3, 4]),
  caso("Criterio desconocido → todos", () => ids(filtrarVehiculos(datos(), "color", "rojo")), [1, 2, 3, 4]),
  caso("Devuelve un array nuevo (no el mismo)", () => {
    const lista = datos();
    return exige(filtrarVehiculos(lista, "tipo", "")) !== lista;
  }, true),
  caso("No modifica el array recibido", () => {
    const lista = datos();
    exige(filtrarVehiculos(lista, "tipo", "moto"));
    return lista;
  }, vehiculosIniciales),
]);

// ---------- 3.6 calcularEstadisticasPorTipo ----------
bloque("3.6 calcularEstadisticasPorTipo()", 1.25, [
  caso("Datos iniciales", () => calcularEstadisticasPorTipo(datos()), {
    bici: { total: 2, mediaKm: 6.5, mediaBateria: 90 },
    patinete: { total: 1, mediaKm: 2.5, mediaBateria: 45 },
    moto: { total: 1, mediaKm: 22, mediaBateria: 15 },
  }),
  caso("Array vacío → todo a 0", () => calcularEstadisticasPorTipo([]), {
    bici: { total: 0, mediaKm: 0, mediaBateria: 0 },
    patinete: { total: 0, mediaKm: 0, mediaBateria: 0 },
    moto: { total: 0, mediaKm: 0, mediaBateria: 0 },
  }),
  caso("Redondeo de medias a 2 decimales", () => calcularEstadisticasPorTipo([
    { id: 1, codigo: "A", tipo: "patinete", bateria: 10, tarifaMinuto: 1, viajes: [{ minutos: 1, km: 1 }], estado: "disponible" },
    { id: 2, codigo: "B", tipo: "patinete", bateria: 10, tarifaMinuto: 1, viajes: [{ minutos: 1, km: 1 }], estado: "disponible" },
    { id: 3, codigo: "C", tipo: "patinete", bateria: 11, tarifaMinuto: 1, viajes: [{ minutos: 1, km: 2 }], estado: "taller" },
  ]).patinete, { total: 3, mediaKm: 1.33, mediaBateria: 10.33 }),
  caso("No modifica el array recibido", () => {
    const lista = datos();
    exige(calcularEstadisticasPorTipo(lista));
    return lista;
  }, vehiculosIniciales),
]);

// ---------- Singleton Almacen ----------
// Guarda lo que hubiera en localStorage para restaurarlo al acabar
const respaldoStorage = typeof localStorage !== "undefined" ? localStorage.getItem(CLAVE_STORAGE) : null;

function restaurarStorage() {
  if (typeof localStorage === "undefined") return;
  if (respaldoStorage === null) localStorage.removeItem(CLAVE_STORAGE);
  else localStorage.setItem(CLAVE_STORAGE, respaldoStorage);
}

bloque("Singleton · Almacen", 0.75, [
  caso("getInstance() devuelve siempre el mismo objeto",
    () => Almacen.getInstance() === Almacen.getInstance(), true),
  caso("guardar() usa exactamente la clave CLAVE_STORAGE", () => {
    localStorage.removeItem(CLAVE_STORAGE);
    Almacen.getInstance().guardar([{ id: 99 }]);
    return localStorage.getItem(CLAVE_STORAGE) !== null;
  }, true),
  caso("guardar() y cargar() recuperan los mismos datos", () => {
    const lista = datos();
    lista[0].bateria = 33;
    Almacen.getInstance().guardar(lista);
    return Almacen.getInstance().cargar();
  }, (() => { const l = copia(vehiculosIniciales); l[0].bateria = 33; return l; })()),
  caso("Tras borrar(), cargar() devuelve los datos iniciales", () => {
    Almacen.getInstance().borrar();
    return Almacen.getInstance().cargar();
  }, vehiculosIniciales),
  caso("Tras borrar(), cargar() devuelve una COPIA independiente", () => {
    Almacen.getInstance().borrar();
    const cargados = Almacen.getInstance().cargar();
    return cargados !== vehiculosIniciales && cargados[0].viajes !== vehiculosIniciales[0].viajes;
  }, true),
]);

// ---------- Ejecución ----------
function ejecutarTests() {
  const resultados = bloques.map((b) => {
    const casos = b.casos.map((c) => {
      let obtenido;
      let ok = false;
      let error = null;
      try {
        obtenido = c.obtener();
        ok = iguales(obtenido, c.esperado);
      } catch (e) {
        error = e.message;
      }
      return { ...c, obtenido, ok, error };
    });
    const superados = casos.filter((c) => c.ok).length;
    const nota = Math.round((b.puntos * superados / casos.length) * 100) / 100;
    return { nombre: b.nombre, puntos: b.puntos, casos, superados, nota };
  });
  restaurarStorage();
  return resultados;
}

function mostrar(valor) {
  if (valor === undefined) return "undefined";
  return JSON.stringify(valor);
}

function pintarResultados(resultados) {
  const contenedor = document.getElementById("resultados");
  const resumen = document.getElementById("resumen");
  let total = 0;
  let maximo = 0;
  let casosOk = 0;
  let casosTotales = 0;

  resultados.forEach((b) => {
    total += b.nota;
    maximo += b.puntos;
    casosOk += b.superados;
    casosTotales += b.casos.length;

    const seccion = document.createElement("details");
    seccion.className = "bloque " + (b.superados === b.casos.length ? "ok" : "ko");
    seccion.open = b.superados !== b.casos.length;

    const titulo = document.createElement("summary");
    titulo.textContent = `${b.nombre} — ${b.superados}/${b.casos.length} casos`;
    seccion.appendChild(titulo);

    const lista = document.createElement("ul");
    b.casos.forEach((c) => {
      const li = document.createElement("li");
      li.className = c.ok ? "ok" : "ko";
      const estado = c.ok ? "✔" : "✘";
      li.innerHTML = `<span class="icono">${estado}</span> ${c.descripcion}`;
      if (!c.ok) {
        const detalle = document.createElement("pre");
        detalle.textContent = c.error
          ? `Error: ${c.error}`
          : `Esperado: ${mostrar(c.esperado)}\nObtenido: ${mostrar(c.obtenido)}`;
        li.appendChild(detalle);
      }
      lista.appendChild(li);
    });
    seccion.appendChild(lista);
    contenedor.appendChild(seccion);
  });

  resumen.innerHTML =
    `<strong>${casosOk} / ${casosTotales}</strong> casos superados` +
    `<br><small>Los tests comprueban la lógica; la nota final se pone con la rúbrica del PDF (apartado 10).</small>`;
}

if (typeof document !== "undefined" && document.getElementById) {
  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("resultados")) {
      pintarResultados(ejecutarTests());
    }
  });
}
