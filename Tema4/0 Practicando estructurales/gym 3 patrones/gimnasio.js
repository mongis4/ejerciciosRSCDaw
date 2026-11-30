export class Gimnasio {
  static instance = null;
  constructor() {
    if (Gimnasio.instance !== null) {
      throw new Error("Usa Gimnasio.getInstance()");
    }
    this.socios = new Map(); // nombre → socio
    this.suscritos = []; // para la parte C
  }

  static getInstance() {
    if (Gimnasio.instance === null) {
      Gimnasio.instance = new Gimnasio(); // ← AQUÍ se crea y se guarda
    }
    return Gimnasio.instance;
  }

  altaSocio(socio) {
    if (!this.socios.has(socio)) {
      this.socios.set(socio.nombre, socio);
    }
  }

  ingresosMensuales() {
    let total = 0;
    this.socios.forEach((s) => {
      total += s.getCuota();
    });
    return total;
  }

  suscribir(socio) {
    if (!this.suscritos.includes(socio)) {
      this.suscritos.push(socio);
    }
  }

  desuscribir(socio) {
    if (this.suscritos.includes(socio)) {
      const pos = this.suscritos.indexOf(socio);
      if (pos !== -1) this.suscritos.splice(pos, 1);
    }

    //opcion dos: this.suscritos = this.suscritos.filter((s) => s !== socio);
  }

  publicarClase(clase) {
    this.suscritos.forEach((socio) => socio.recibir(clase));
  }
}
