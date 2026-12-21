const numeros = [10, 1, 5, 100, 25, -3];

const pueblos = ["Zarautz", "éibar", "Getxo", "Álava", "bilbao", "Irun"];

const vinos = [
  {
    id: 1,
    nombre: "Viña Ardanza",
    bodega: "La Rioja Alta",
    anio: 2016,
    precio: 24.5,
    puntuacion: 93,
    stock: 12,
    fechaCompra: "2025-03-10",
    uvas: ["Tempranillo", "Garnacha"],
    ecologico: false,
    denominacion: "Rioja",
  },
  {
    id: 2,
    nombre: "Txakoli Gorka Izagirre",
    bodega: "Gorka Izagirre",
    anio: 2023,
    precio: 9.9,
    puntuacion: 88,
    stock: 40,
    fechaCompra: "2025-11-02",
    uvas: ["Hondarrabi Zuri"],
    ecologico: true,
    denominacion: "Bizkaiko Txakolina",
  },
  {
    id: 3,
    nombre: "Áster Crianza",
    bodega: "Áster",
    anio: 2019,
    precio: 18,
    puntuacion: 91,
    stock: 0,
    fechaCompra: "2024-12-20",
    uvas: ["Tinto Fino"],
    ecologico: false,
    denominacion: "Ribera del Duero",
  },
  {
    id: 4,
    nombre: "artadi Viñas de Gain",
    bodega: "Artadi",
    anio: 2020,
    precio: 16.75,
    puntuacion: 92,
    stock: 7,
    fechaCompra: "2025-06-01",
    uvas: ["Tempranillo"],
    ecologico: true,
    denominacion: null,
  },
  {
    id: 5,
    nombre: "Pago de Carraovejas",
    bodega: "Pago de Carraovejas",
    anio: 2019,
    precio: 38,
    puntuacion: 94,
    stock: 3,
    fechaCompra: "2025-01-15",
    uvas: ["Tinto Fino", "Cabernet Sauvignon", "Merlot"],
    ecologico: false,
    denominacion: "Ribera del Duero",
  },
  {
    id: 6,
    nombre: "Mar de Frades",
    bodega: "Mar de Frades",
    anio: 2023,
    precio: 14.2,
    puntuacion: 89,
    stock: 25,
    fechaCompra: "2025-08-30",
    uvas: ["Albariño"],
    ecologico: false,
    denominacion: "Rías Baixas",
  },
  {
    id: 7,
    nombre: "Clos Mogador",
    bodega: "Clos Mogador",
    anio: 2018,
    precio: 65,
    puntuacion: 96,
    stock: 2,
    fechaCompra: "2024-10-05",
    uvas: ["Garnacha", "Cariñena", "Syrah", "Cabernet Sauvignon"],
    ecologico: true,
    denominacion: "Priorat",
  },
  {
    id: 8,
    nombre: "Ermita d'Espiells",
    bodega: "Juvé & Camps",
    anio: 2023,
    precio: 9.9,
    puntuacion: 86,
    stock: 60,
    fechaCompra: "2025-11-02",
    uvas: ["Macabeo", "Xarel·lo", "Parellada"],
    ecologico: false,
    denominacion: "Penedès",
  },
];

console.log("Por DOP, null al final");
console.log("");

function ordernarPorDop(vinos) {
  const copiaVinos = [...vinos];
  return copiaVinos.sort((a, b) => {
    if (a.denominacion === null && b.denominacion === null) return 0;
    if (a.denominacion === null) return 1;
    if (b.denominacion === null) return -1;
    return a.denominacion.localeCompare(b.denominacion, "es");
  });
}

const resultado5 = ordernarPorDop(vinos);

for (const vino of resultado5) {
  console.log(vino.nombre + " " + vino.denominacion + " " + vino.puntuacion);
}
/*  */

console.log("");
console.log(
  "Ecologicos primero, dentro de cada grupo, por puntuacion descendente",
);
console.log("");

function ordernarPorEco(vinos) {
  const copiaVinos = [...vinos];
  return copiaVinos.sort((a, b) => {
    return b.ecologico - a.ecologico || b.puntuacion - a.puntuacion;
  });
}

const resultado4 = ordernarPorEco(vinos);

for (const vino of resultado4) {
  const esEco = vino.ecologico ? "ecologico" : "NO";
  console.log(vino.anio + " " + esEco + " " + vino.puntuacion);
}

console.log("");
console.log("Por añada, precio y nombre");
function ordenarPorAnio(vinos) {
  const copiaVinos = [...vinos];
  return copiaVinos.sort((a, b) => {
    return (
      b.anio - a.anio ||
      a.precio - b.precio ||
      a.nombre.localeCompare(b.nombre, "es")
    );
  });
}
const resultado3 = ordenarPorAnio(vinos);

for (const vino of resultado3) {
  console.log(vino.anio + " " + vino.precio + " " + vino.nombre);
}

console.log("");
function ordenarPorUvas(vinos) {
  const copiaVinos = [...vinos];
  return copiaVinos.sort((a, b) => b.uvas.length - a.uvas.length);
}
const resultado2 = ordenarPorUvas(vinos);

for (const vino of resultado2) {
  console.log(vino.nombre + " " + vino.uvas.length);
}

console.log("");
console.log("Por FECHA de compra");

function ordenarPorFechaCompra(vinos) {
  const copiaVinos = [...vinos];
  return copiaVinos.sort(
    (a, b) => new Date(a.fechaCompra) - new Date(b.fechaCompra),
  );
}

const resultado = ordenarPorFechaCompra(vinos);

for (const vino of resultado) {
  console.log(vino.nombre + " - " + vino.precio);
}

function ordenarPueblos(arr) {
  const copia = [...arr];
  return copia.sort((a, b) => a.localeCompare(b, "es"));
}
console.log(ordenarPueblos(pueblos));

function ordenarNumeros(arr) {
  const copia = [...arr];
  return copia.sort((a, b) => a - b);
}

console.log(ordenarNumeros(numeros));
