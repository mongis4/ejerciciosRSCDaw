// ===== RECEPTORES (no tocar) =====
class Luz {
  constructor(sala) {
    this.sala = sala;
  }
  encender() {
    console.log(`💡 Luz de ${this.sala} encendida`);
  }
  apagar() {
    console.log(`💡 Luz de ${this.sala} apagada`);
  }
}

class Altavoz {
  constructor() {
    this.volumen = 0;
  }
  poner(lista) {
    console.log(`🎵 Sonando: ${lista}`);
  }
  subir() {
    this.volumen = Math.min(this.volumen + 10, 100);
    console.log(`🔊 Volumen: ${this.volumen}`);
  }
}

// TODO 1: un comando por acción (solo necesitan ejecutar())
//   EncenderLuz, ApagarLuz, PonerMusica, SubirVolumen

class EncenderLuz {
  constructor(luz) {
    this.luz = luz;
  }
  ejecutar() {
    this.luz.encender();
  }
}

class ApagarLuz {
  constructor(luz) {
    this.luz = luz;
  }
  ejecutar() {
    this.luz.apagar();
  }
}

class PonerMusica {
  constructor(altavoz, lista) {
    this.altavoz = altavoz;
    this.lista = lista;
  }
  ejecutar() {
    this.altavoz.poner(this.lista);
  }
}
class SubirVolumen {
  constructor(altavoz) {
    this.altavoz = altavoz;
  }
  ejecutar() {
    this.altavoz.subir();
  }
}
// TODO 2: el Mando
//   asignar(numeroBoton, comando)
class Mando {
  constructor() {
    this.botones = new Map();
  }

  asignar(numeroBoton, comando) {
    this.botones.set(numeroBoton, comando);
  }

  //   pulsar(numeroBoton) → ejecuta el comando; si no tiene → "Botón X sin asignar"
  pulsar(numeroBoton) {
    if (!this.botones.has(numeroBoton))
      return console.log(`Botón ${numeroBoton} sin asignar`);
    this.botones.get(numeroBoton).ejecutar();
  }
}

// TODO 3: el modo fiesta: un comando que recibe VARIOS comandos y los ejecuta todos

class Fiesta {
  constructor(comandos) {
    this.combo = comandos;
  }

  ejecutar() {
    this.combo.forEach((c) => {
      c.ejecutar();
    });
  }
}

const salon = new Luz("salón");
const cocina = new Luz("cocina");
const altavoz = new Altavoz();
const mando = new Mando();

mando.asignar(1, new EncenderLuz(salon));
mando.asignar(2, new ApagarLuz(salon));
// TODO: asigna al botón 4 el modo fiesta: encender la cocina, poner "lista fiesta" y subir el volumen DOS veces

mando.asignar(
  4,
  new Fiesta([
    new EncenderLuz(cocina),
    new PonerMusica(altavoz, "lista fiesta"),
    new SubirVolumen(altavoz),
    new SubirVolumen(altavoz),
  ]),
);

mando.pulsar(1); // 💡 Luz de salón encendida
mando.pulsar(2); // 💡 Luz de salón apagada
mando.pulsar(3); // Botón 3 sin asignar
mando.pulsar(4); // 💡 Luz de cocina encendida
// 🎵 Sonando: lista fiesta
// 🔊 Volumen: 10
// 🔊 Volumen: 20

mando.asignar(1, new SubirVolumen(altavoz)); // reasignar el botón 1
mando.pulsar(1); // 🔊 Volumen: 30
