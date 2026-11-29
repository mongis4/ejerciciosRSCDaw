// 🔒 API EXTERNA (no se puede modificar)
class MusicApi {
  fetchTracks() {
    return [
      { name: "Intro", author: "Banda A", length: "3:45" },
      { name: "Final", author: "Banda B", length: "4:05" },
      { name: "Corto", author: "Banda A", length: "0:30" },
    ];
  }
}

// 🔒 NUESTRO REPRODUCTOR (no se puede modificar)
// Recibe una "fuente" que tenga un método getCanciones()
class Reproductor {
  constructor(fuente) {
    this.fuente = fuente;
  }
  listar() {
    this.fuente
      .getCanciones()
      .forEach((c) =>
        console.log(`🎵 ${c.titulo} - ${c.artista} (${c.segundos} s)`),
      );
  }
  duracionTotal() {
    const total = this.fuente
      .getCanciones()
      .reduce((acc, c) => acc + c.segundos, 0);
    return `${Math.floor(total / 60)} min ${total % 60} s`;
  }
}

// TODO: la clase FuenteCanciones

class FuenteCanciones {
  constructor(api) {
    this.api = api.fetchTracks();
  }
  getCanciones() {
    let canciones = [];
    this.api.forEach((c) => {
      const minutosSegundos = c.length.split(":");
      const cancionAdaptada = {
        titulo: c.name,
        artista: c.author,
        segundos:
          Number.parseInt(minutosSegundos[0]) * 60 +
          Number.parseInt(minutosSegundos[1]),
      };
      canciones.push(cancionAdaptada);
    });
    return canciones;
  }
}

// ---- Pruebas ----
const reproductor = new Reproductor(new FuenteCanciones(new MusicApi()));
reproductor.listar();
// 🎵 Intro - Banda A (225 s)
// 🎵 Final - Banda B (245 s)
// 🎵 Corto - Banda A (30 s)
console.log(reproductor.duracionTotal()); // 8 min 20 s
