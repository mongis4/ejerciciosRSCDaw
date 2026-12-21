/* =========================================================
   DATOS — Rutas de montaña (datos de práctica, aproximados)
   ---------------------------------------------------------
   Cada ruta es un OBJETO con:
     - id            → número único
     - nombre        → texto
     - provincia     → "Araba" | "Bizkaia" | "Gipuzkoa" | "Nafarroa"
     - km            → número (puede tener decimales)
     - desnivel      → número (metros)
     - dificultad    → "facil" | "media" | "dificil"
     - etiquetas     → ARRAY de textos
     - valoraciones  → ARRAY de OBJETOS { usuario, nota }  (nota de 1 a 5)
     - hecha         → booleano (true si ya la has hecho)

   Se declara con let (no const) porque al BORRAR rutas
   vas a reasignar el array con filter.
   ========================================================= */

let rutas = [
  {
    id: 1,
    nombre: "Gorbea desde Pagomakurre",
    provincia: "Bizkaia",
    km: 11.5,
    desnivel: 680,
    dificultad: "media",
    etiquetas: ["cumbre", "bosque", "cruz"],
    valoraciones: [
      { usuario: "ane", nota: 5 },
      { usuario: "mikel", nota: 4 },
      { usuario: "june", nota: 5 },
    ],
    hecha: true,
  },
  {
    id: 2,
    nombre: "Anboto por Urkiola",
    provincia: "Bizkaia",
    km: 9.8,
    desnivel: 750,
    dificultad: "dificil",
    etiquetas: ["cumbre", "roca", "vistas"],
    valoraciones: [
      { usuario: "iker", nota: 5 },
      { usuario: "ane", nota: 4 },
    ],
    hecha: false,
  },
  {
    id: 3,
    nombre: "Pagasarri",
    provincia: "Bizkaia",
    km: 8.2,
    desnivel: 520,
    dificultad: "facil",
    etiquetas: ["ciudad", "vistas"],
    valoraciones: [
      { usuario: "mikel", nota: 3 },
      { usuario: "leire", nota: 4 },
      { usuario: "unai", nota: 3 },
    ],
    hecha: true,
  },
  {
    id: 4,
    nombre: "Txindoki desde Larraitz",
    provincia: "Gipuzkoa",
    km: 8.0,
    desnivel: 900,
    dificultad: "dificil",
    etiquetas: ["cumbre", "roca", "vistas"],
    valoraciones: [
      { usuario: "june", nota: 5 },
      { usuario: "iker", nota: 5 },
      { usuario: "leire", nota: 4 },
    ],
    hecha: false,
  },
  {
    id: 5,
    nombre: "Flysch de Zumaia",
    provincia: "Gipuzkoa",
    km: 13.0,
    desnivel: 350,
    dificultad: "facil",
    etiquetas: ["costa", "acantilado", "vistas"],
    valoraciones: [
      { usuario: "ane", nota: 5 },
      { usuario: "unai", nota: 5 },
    ],
    hecha: false,
  },
  {
    id: 6,
    nombre: "Aizkorri por Arantzazu",
    provincia: "Gipuzkoa",
    km: 15.5,
    desnivel: 1050,
    dificultad: "dificil",
    etiquetas: ["cumbre", "bosque"],
    valoraciones: [{ usuario: "mikel", nota: 4 }],
    hecha: false,
  },
  {
    id: 7,
    nombre: "Monte Ulia",
    provincia: "Gipuzkoa",
    km: 7.5,
    desnivel: 250,
    dificultad: "facil",
    etiquetas: ["costa", "ciudad", "bosque"],
    valoraciones: [],
    hecha: false,
  },
  {
    id: 8,
    nombre: "Salto del Nervión",
    provincia: "Araba",
    km: 10.0,
    desnivel: 200,
    dificultad: "facil",
    etiquetas: ["cascada", "vistas"],
    valoraciones: [
      { usuario: "leire", nota: 4 },
      { usuario: "june", nota: 5 },
      { usuario: "iker", nota: 4 },
    ],
    hecha: true,
  },
  {
    id: 9,
    nombre: "Itxina por Pagomakurre",
    provincia: "Bizkaia",
    km: 12.0,
    desnivel: 600,
    dificultad: "media",
    etiquetas: ["roca", "cueva", "bosque"],
    valoraciones: [{ usuario: "unai", nota: 5 }],
    hecha: false,
  },
  {
    id: 10,
    nombre: "Peñas de Aia",
    provincia: "Gipuzkoa",
    km: 10.5,
    desnivel: 700,
    dificultad: "media",
    etiquetas: ["cumbre", "roca"],
    valoraciones: [
      { usuario: "ane", nota: 3 },
      { usuario: "mikel", nota: 4 },
    ],
    hecha: false,
  },
  {
    id: 11,
    nombre: "Nacedero del Urederra",
    provincia: "Nafarroa",
    km: 6.5,
    desnivel: 300,
    dificultad: "facil",
    etiquetas: ["río", "cascada", "bosque"],
    valoraciones: [
      { usuario: "june", nota: 5 },
      { usuario: "leire", nota: 5 },
      { usuario: "unai", nota: 4 },
    ],
    hecha: false,
  },
  {
    id: 12,
    nombre: "Ruta de los dólmenes (Laguardia)",
    provincia: "Araba",
    km: 14.0,
    desnivel: 150,
    dificultad: "facil",
    etiquetas: ["historia", "viñedos"],
    valoraciones: [{ usuario: "iker", nota: 3 }],
    hecha: false,
  },
  {
    id: 13,
    nombre: "Ortzanzurieta desde Ibañeta",
    provincia: "Nafarroa",
    km: 9.0,
    desnivel: 650,
    dificultad: "media",
    etiquetas: ["cumbre", "vistas", "pirineo"],
    valoraciones: [
      { usuario: "mikel", nota: 5 },
      { usuario: "ane", nota: 4 },
    ],
    hecha: false,
  },
  {
    id: 14,
    nombre: "Mesa de los Tres Reyes",
    provincia: "Nafarroa",
    km: 16.0,
    desnivel: 1200,
    dificultad: "dificil",
    etiquetas: ["cumbre", "pirineo", "roca"],
    valoraciones: [
      { usuario: "unai", nota: 5 },
      { usuario: "iker", nota: 4 },
    ],
    hecha: false,
  },
];

function mediaValoraciones(ruta) {
  // TODO 1
  if (ruta.valoraciones.length <= 0) return 0;
  let valoraciones = [...ruta.valoraciones];

  let total = valoraciones.reduce((acc, v) => acc + v.nota, 0);
  const totalValoraciones = valoraciones.length;

  return total / totalValoraciones;
}

function mejorValorada() {
  const mejor = ["ruta", 0];
  rutas.forEach((r) => {
    const mediaRuta = mediaValoraciones(r);
    if (mediaRuta > mejor[1]) {
      mejor[0] = r;
      mejor[1] = mediaRuta;
    }
  });
  return mejor[0];
}

console.log(mejorValorada());
