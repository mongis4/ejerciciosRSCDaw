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

function desnivelMaximo(lista) {
  // TODO 2
  let maximo = lista.reduce((max, r) => Math.max(max, r.desnivel), 0);
  return maximo;
}

console.log("Maximo desnivel");
console.log("");
console.log(desnivelMaximo(rutas));

function mediaValoraciones(ruta) {
  // TODO 1
  if (ruta.valoraciones.length <= 0) return 0;
  let valoraciones = [...ruta.valoraciones];

  let total = valoraciones.reduce((acc, v) => acc + v.nota, 0);
  const totalValoraciones = valoraciones.length;

  return total / totalValoraciones;
}

const valoraciones = mediaValoraciones(rutas[0]);
console.log(valoraciones);

/* valoraciones.forEach((valoracion) => {
  console.log(valoracion.usuario);
}); */
