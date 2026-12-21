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
];

/* const etiquetas = ["cumbre", "roca", "vistas"];

const etiquetasHTML = etiquetas
  .map((e) => `<span class="tag">#${e}</span>`)
  .join("");

console.log(etiquetasHTML);

const media = 2;
const estrellas =
  "★".repeat(Math.round(media)) + "☆".repeat(5 - Math.round(media));
console.log(estrellas);

const porcentaje = 600 > 0 ? (Number.parseInt(244) * 100) / 600 : 0;

console.log(porcentaje); */

const entrada = "cumbre, roca, vistas,     ";

const etiquetas = entrada.split(",");
const limpias = [];
etiquetas.forEach((e) => {
  const etiqueta = e.trim();
  if (etiqueta !== "") limpias.push(etiqueta);
});

console.log(limpias);
