// 🔒 SERVICIOS (no se pueden modificar)
class Conversor {
  convertir(archivo) {
    const nombre = archivo.split(".")[0];
    console.log(`🎞 Convertido ${archivo} → ${nombre}.mp4`);
    return `${nombre}.mp4`;
  }
}
class Miniaturas {
  generar(video) {
    console.log(`🖼 Miniatura creada para ${video}`);
    return video.replace(".mp4", ".jpg");
  }
}
class Subtitulos {
  crear(video, idioma) {
    console.log(`💬 Subtítulos (${idioma}) para ${video}`);
  }
}
class Almacen {
  subir(video, miniatura) {
    console.log(`☁ Subido ${video} con ${miniatura}`);
    return `https://videos.clase/${video}`;
  }
}

// TODO: la clase Publicador
class Publicador {
  constructor(conversor, miniaturas, subtitulos, almacen) {
    this.conversor = conversor;
    this.miniaturas = miniaturas;
    this.subtitulos = subtitulos;
    this.almacen = almacen;
    this.extensiones = ["mov", "avi", "mp4"];
  }
  publicar(nombre, idioma = "es") {
    const extension = nombre.split(".").pop();
    if (!this.extensiones.includes(extension))
      throw new Error(`Formato no permitido: ${extension}`);
    const video = this.conversor.convertir(nombre);
    const miniatura = this.miniaturas.generar(video);
    this.subtitulos.crear(video, idioma);
    const enlace = this.almacen.subir(video, miniatura);
    return enlace;
  }
}

// ---- Pruebas ----
const pub = new Publicador(
  new Conversor(),
  new Miniaturas(),
  new Subtitulos(),
  new Almacen(),
);

console.log(`✅ ${pub.publicar("clase1.mov")}`);
// 🎞 Convertido clase1.mov → clase1.mp4
// 🖼 Miniatura creada para clase1.mp4
// 💬 Subtítulos (es) para clase1.mp4
// ☁ Subido clase1.mp4 con clase1.jpg
// ✅ https://videos.clase/clase1.mp4

console.log(`✅ ${pub.publicar("tema2.avi", "en")}`);
// 🎞 Convertido tema2.avi → tema2.mp4
// 🖼 Miniatura creada para tema2.mp4
// 💬 Subtítulos (en) para tema2.mp4
// ☁ Subido tema2.mp4 con tema2.jpg
// ✅ https://videos.clase/tema2.mp4

try {
  pub.publicar("foto.png");
} catch (e) {
  console.log(e.message); // Formato no permitido: png   ← y NADA más antes
}
