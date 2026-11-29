//STATE
class Puerta {
  constructor() {
    // TODO: empieza cerrada
    this.estado = new Cerrado();
  }
  // TODO: abrir(), cerrar(), bloquear(), desbloquear()

  cambiar(nuevoEstado) {
    this.estado = nuevoEstado;
  }
  // Cada acción SOLO delega en el estado actual, pasándole la puerta (this)
  abrir() {
    this.estado.abrir(this);
  }
  cerrar() {
    this.estado.cerrar(this);
  }
  bloquear() {
    this.estado.bloquear(this);
  }
  desbloquear() {
    this.estado.desbloquear(this);
  }
}

// TODO: lo demás lo diseñas tú

class Abierto {
  abrir() {
    console.log("⚠ Ya está abierta");
  }
  cerrar(puerta) {
    console.log("🚪 Puerta cerrada");
    puerta.cambiar(new Cerrado());
  }
  bloquear() {
    console.log("⚠ Ciérrala antes de bloquear");
  }
  desbloquear() {
    console.log("⚠ No está bloqueada");
  }
}

class Cerrado {
  abrir(puerta) {
    console.log("🚪 Puerta abierta");
    puerta.cambiar(new Abierto()); // el ESTADO decide a cuál se pasa
  }
  cerrar() {
    console.log("⚠ Ya está cerrada"); // no cambia nada
  }
  bloquear(puerta) {
    console.log("🔒 Puerta bloqueada");
    puerta.cambiar(new Bloqueado());
  }
  desbloquear() {
    console.log("⚠ No está bloqueada");
  }
}
class Bloqueado {
  abrir() {
    console.log("⚠ Está bloqueada");
  }
  cerrar() {
    console.log("⚠ Ya está cerrada"); // no cambia nada
  }
  bloquear() {
    console.log("⚠ Ya está bloqueada");
  }
  desbloquear(puerta) {
    console.log("🔓 Puerta desbloqueada");
    puerta.cambiar(new Cerrado());
  }
}

// ---- Pruebas ----
const puerta = new Puerta();
puerta.abrir(); // 🚪 Puerta abierta
puerta.bloquear(); // ⚠ Ciérrala antes de bloquear
puerta.cerrar(); // 🚪 Puerta cerrada
puerta.bloquear(); // 🔒 Puerta bloqueada
puerta.abrir(); // ⚠ Está bloqueada
puerta.desbloquear(); // 🔓 Puerta desbloqueada
puerta.abrir(); // 🚪 Puerta abierta
puerta.abrir(); // ⚠ Ya está abierta
