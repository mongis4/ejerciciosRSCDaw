"use strict";

/* =====================================================================
   MoviRent · Examen práctico DWEC (UT4)
   ---------------------------------------------------------------------
   - Conserva nombres, parámetros y retornos de las funciones obligatorias.
   - tests.html ejecuta estas funciones directamente.
   - Las funciones obligatorias NO acceden al DOM ni a localStorage.
   - Solo la clase Almacen puede usar localStorage.
   - Puedes crear todas las funciones auxiliares que necesites.
   ===================================================================== */

// ---------------------------------------------------------------------
// Constantes y datos iniciales (no los modifiques)
// ---------------------------------------------------------------------
const CLAVE_STORAGE = "movirent-vehiculos";

// % de batería que se gasta por cada kilómetro recorrido
const CONSUMO_POR_KM = { bici: 2, patinete: 3, moto: 4 };

const TIPOS_VALIDOS = ["bici", "patinete", "moto"];

const vehiculosIniciales = [
  {
    id: 1,
    codigo: "B-01",
    tipo: "bici",
    bateria: 80,
    tarifaMinuto: 0.1,
    viajes: [
      { minutos: 20, km: 5 },
      { minutos: 35, km: 8 },
    ],
    estado: "disponible",
  },
  {
    id: 2,
    codigo: "P-01",
    tipo: "patinete",
    bateria: 45,
    tarifaMinuto: 0.15,
    viajes: [{ minutos: 10, km: 2.5 }],
    estado: "disponible",
  },
  {
    id: 3,
    codigo: "M-01",
    tipo: "moto",
    bateria: 15,
    tarifaMinuto: 0.3,
    viajes: [{ minutos: 40, km: 22 }],
    estado: "taller",
  },
  {
    id: 4,
    codigo: "B-02",
    tipo: "bici",
    bateria: 100,
    tarifaMinuto: 0.1,
    viajes: [],
    estado: "disponible",
  },
];

// ---------------------------------------------------------------------
// PATRÓN CREACIONAL · SINGLETON
// ---------------------------------------------------------------------
class Almacen {
  // TODO: implementa el patrón Singleton.
  static instance = null;
  constructor() {
    if (Almacen.instance !== null) {
      throw new Error("Usa Almacen.getInstance()");
      this.vehiculos = new Map();
    }
  }

  // Métodos obligatorios: getInstance(), cargar(), guardar(vehiculos), borrar()
  static getInstance() {
    if (Almacen.instance === null) {
      Almacen.instance = new Almacen(); // ← AQUÍ se crea y se guarda
    }
    return Almacen.instance;
  }
  cargar() {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    return guardado
      ? JSON.parse(guardado)
      : structuredClone(vehiculosIniciales);
  }
  guardar(vehiculos) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(vehiculos));
  }
  borrar() {
    localStorage.removeItem(CLAVE_STORAGE);
    return structuredClone(CLAVE_STORAGE);
  }
}

// ---------------------------------------------------------------------
// FUNCIONES OBLIGATORIAS (lógica pura)
// ---------------------------------------------------------------------

// 3.1
function calcularKmTotales(viajes) {
  // TODO
  if (viajes.length === 0) return 0;
  let totalKm = 0;
  viajes.forEach((viaje) => {
    totalKm += viaje.km;
  });
  return Number.parseFloat(totalKm.toFixed(2));
}

// 3.2
function crearVehiculo(vehiculos, codigo, tipo, tarifaMinuto) {
  // TODO
  if (codigo.trim().length === 0) {
    return {
      creado: false,
      mensaje: "El código es obligatorio",
      vehiculo: null,
    };
  }
  if (!TIPOS_VALIDOS.includes(tipo)) {
    return {
      creado: false,
      mensaje: "Tipo de vehículo no válido",
      vehiculo: null,
    };
  }
  if (Number.isNaN(tarifaMinuto) || tarifaMinuto <= 0) {
    return {
      creado: false,
      mensaje: "La tarifa debe ser mayor que cero",
      vehiculo: null,
    };
  }
  if (vehiculos.includes(codigo)) {
    return { creado: false, mensaje: "El código ya existe", vehiculo: null };
  }

  function idSiguiente() {
    const maxId = 0;
    vehiculos.forEach((v) => {
      const partesId = v.id.split("-");
      if (Number.parseInt(partesId[1]) > maxId) {
        maxId = partesId[1];
      }
    });
    return maxId + 1;
  }

  return {
    creado: true,
    mensaje: "Vehículo creado correctamente",
    vehiculo: {
      id: idSiguiente(),
      codigo: codigo.trim().toUpperCase(),
      tipo: tipo,
      tarifaMinuto: tarifaMinuto,
      bateria: 100,
      viajes: [],
      estado: "disponible",
    },
  };
}

// 3.3
function validarViaje(vehiculo, viaje) {
  // TODO
  if (vehiculo.estado !== "disponible") return "El vehículo no está disponible";
  if (Number.isNaN(viaje.minutos) || viaje.minutos <= 0) {
    return "Los minutos deben ser un número entero mayor que cero";
  }
  if (viaje.km < 0) {
    return "Los kilómetros no pueden ser negativos";
  }
  if (vehiculo.bateria < 10) {
    return "Batería insuficiente para este viaje";
  }
  return "Viaje válido";
}

// 3.4
function calcularPrecio(vehiculo, viaje) {
  // TODO
}

// 3.5 · PATRÓN DE COMPORTAMIENTO · STRATEGY
function filtrarVehiculos(vehiculos, criterio, texto) {
  // TODO: debe resolverse con el patrón Strategy
}

// 3.6
function calcularEstadisticasPorTipo(vehiculos) {
  // TODO
  const sumas = vehiculosIniciales.reduce((acc, v) => {
    const kmVehiculo = v.viajes.reduce((suma, viaje) => suma + viaje.km, 0);

    if (!acc[v.tipo]) {
      acc[v.tipo] = { total: 0, sumaKm: 0, sumaBateria: 0 };
    }

    acc[v.tipo].total++;
    acc[v.tipo].sumaKm += kmVehiculo;
    acc[v.tipo].sumaBateria += v.bateria;

    return acc;
  }, {});

  // Paso 2: convertir las sumas en medias
  const resumen = {};
  for (const tipo in sumas) {
    const s = sumas[tipo];
    resumen[tipo] = {
      total: s.total,
      mediaKm: s.sumaKm / s.total,
      mediaBateria: s.sumaBateria / s.total,
    };
  }
  return resumen;
}

// ---------------------------------------------------------------------
// INTEGRACIÓN CON LA INTERFAZ
// ---------------------------------------------------------------------
let vehiculos = [];

function iniciarApp() {
  // TODO: cargar los vehículos usando el Almacen (Singleton).
  vehiculos = Almacen.getInstance().cargar();
  // TODO: rellenar el selector, pintar la flota y las estadísticas.

  const select = document.getElementById("vehiculoSelect");

  vehiculos.forEach((v) => {
    const op = document.createElement("option");
    op.value = v.id;
    op.textContent = `${v.codigo} - ${v.tipo} - ${v.estado}`;
    select.appendChild(op);
  });

  //listar vehiculos
  const ul = document.getElementById("listaVehiculos");
  ul.replaceChildren(); // vaciar
  if (vehiculos.length === 0) {
    const vacio = document.createElement("li");
    vacio.textContent = "No hay vehiculos";
    ul.appendChild(vacio);
    return;
  }
  vehiculos.forEach((v) => {
    const li = document.createElement("li");
    li.textContent = `Codigo: ${v.codigo} Tipo: ${v.tipo} Estado: ${v.estado}`;
    ul.appendChild(li);
  });

  const resumen = calcularEstadisticasPorTipo();

  //listar estadisticas
  const ulEstadisticas = document.getElementById("estadisticas");
  ulEstadisticas.replaceChildren(); // vaciar
  const entradas = Object.entries(resumen);
  if (entradas.length === 0) {
    const vacio = document.createElement("li");
    vacio.textContent = "No hay estadisticas";
    ulEstadisticas.appendChild(vacio);
    return;
  }
  entradas.forEach(([tipo, v]) => {
    const liEsta = document.createElement("li");
    const tituloTipo = document.createElement("h3");
    tituloTipo.textContent = `${tipo}`;
    liEsta.textContent = `Total: ${v.total} mediaKm: ${v.mediaKm} mediaBateria: ${v.mediaBateria}`;
    ulEstadisticas.appendChild(tituloTipo);
    ulEstadisticas.appendChild(liEsta);
  });

  // TODO: registrar los eventos:
  //   - submit de #formVehiculo
  //   - change de #vehiculoSelect
  //   - click de #btnCalcularPrecio, #btnRegistrarViaje, #btnTaller
  //   - click de #btnEstadisticas y #btnRestablecer
  //   - input de #textoFiltro y change de #criterioFiltro
}

// No toques esto: tests.html no tiene interfaz y no debe arrancar la app.
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("formVehiculo")) {
    iniciarApp();
  }
});
