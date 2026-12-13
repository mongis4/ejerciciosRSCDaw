class Reproductor {
  constructor() {
    this.estado = "PARADO";
    this.reproducciones = 0;
  }

  play() {
    if (this.estado === "PARADO") {
      this.estado = "SONANDO";
      this.reproducciones++;
      return { ok: true, mensaje: "Empieza la canción" };
    }
    if (this.estado === "PAUSADO") {
      this.estado = "SONANDO";
      return { ok: true, mensaje: "Continúa la canción" };
    }
    return { ok: false, mensaje: "Ya está sonando" };
  }
  pausa() {
    if (this.estado === "SONANDO") {
      this.estado = "PAUSADO";
      return { ok: true, mensaje: "Pausado" };
    }
    return { ok: false, mensaje: "No se puede pausar" };
  }
  stop() {
    if (this.estado === "SONANDO" || this.estado === "PAUSADO") {
      this.estado = "PARADO";
      return { ok: true, mensaje: "Parado" };
    }
    return { ok: false, mensaje: "Ya está parado" };
  }
}

const r = new Reproductor();
console.log(r.pausa()); // { ok: false, mensaje: "No se puede pausar" }
console.log(r.play()); // { ok: true, mensaje: "Empieza la canción" }
console.log(r.play()); // { ok: false, mensaje: "Ya está sonando" }
console.log(r.pausa()); // { ok: true, mensaje: "Pausado" }
console.log(r.play()); // { ok: true, mensaje: "Continúa la canción" }
console.log(r.stop()); // { ok: true, mensaje: "Parado" }
console.log(r.stop()); // { ok: false, mensaje: "Ya está parado" }
console.log(r.play()); // { ok: true, mensaje: "Empieza la canción" }
console.log(r.estado, r.reproducciones); // SONANDO 2

/* 
Ejercicio 5: un reproductor de música 🎵

De momento, sin patrón State: una clase normal con if. Primero hay que entender la lógica de los estados; el patrón vendrá en el siguiente ejercicio.

El reproductor puede estar en 3 estados:

            play()                 pausa()
PARADO  ───────────►  SONANDO  ───────────►  PAUSADO
   ▲                   │    ▲                    │
   │      stop()       │    │       play()       │
   └───────────────────┘    └────────────────────┘
   ▲                                             │
   └──────────────────── stop() ─────────────────┘

Crea una clase Reproductor con:

Constructor: this.estado = "PARADO" y this.reproducciones = 0.
play()
Desde PARADO: pasa a SONANDO, suma 1 a reproducciones y devuelve { ok: true, mensaje: "Empieza la canción" }.
Desde PAUSADO: pasa a SONANDO sin sumar (es la misma canción) y devuelve { ok: true, mensaje: "Continúa la canción" }.
Desde SONANDO: devuelve { ok: false, mensaje: "Ya está sonando" }.
pausa()
Solo desde SONANDO: pasa a PAUSADO y devuelve { ok: true, mensaje: "Pausado" }.
Si no: { ok: false, mensaje: "No se puede pausar" }.
stop()
Desde SONANDO o PAUSADO: pasa a PARADO y devuelve { ok: true, mensaje: "Parado" }.
Desde PARADO: { ok: false, mensaje: "Ya está parado" }.

*/
