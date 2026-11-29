class Torre {
  constructor() {
    this.aviones = new Map();
    this.enPista = null;
  }

  registrar(avion) {
    if (this.aviones.has(avion.codigo))
      throw new Error("El avión ya existe en la lista");
    this.aviones.set(avion.codigo, avion);
    avion.torre = this;
  }
  solicitarAterrizaje(avion) {
    // ¿hay alguien en la pista? → "⛔ ... pista ocupada, espere" y return
    // si no: ocupa la pista con ese avión, "🛬 ... aterrizando" y avisa al resto
    if (!this.aviones.has(avion.codigo))
      throw new Error("El avión no existe en la lista");
    if (this.enPista) {
      avion.recibir(`⛔ ${avion.codigo}: pista ocupada, espere`);
    } else {
      this.enPista = avion;
      console.log(`🛬 ${this.enPista.codigo} aterrizando`);
      this.aviones.forEach((a) => {
        if (a.codigo !== avion.codigo) {
          a.recibir(`${this.enPista.codigo} está usando la pista`);
        }
      });
    }
  }

  liberar(avion) {
    if (!this.aviones.has(avion.codigo))
      throw new Error("El avión no existe en la lista");
    if (this.enPista !== avion) {
      avion.recibir(`⚠ ${avion.codigo} no está en la pista`);
    } else {
      console.log(`✅ ${avion.codigo} libera la pista`);
      this.aviones.forEach((a) => {
        if (a.codigo !== avion.codigo) {
          a.recibir(`pista libre`);
        }
      });
      this.enPista = null;
    }
  }
}

class Avion {
  constructor(codigo) {
    this.codigo = codigo;
    this.torre = null;
  }
  pedirAterrizar() {
    this.torre.solicitarAterrizaje(this);
  }
  liberarPista() {
    this.torre.liberar(this);
  }
  recibir(mensaje) {
    console.log(`📻 [${this.codigo}] Aviso: ${mensaje}`);
  }
}

const torre = new Torre();
const a1 = new Avion("IB123");
const a2 = new Avion("VY456");
const a3 = new Avion("UX789");
[a1, a2, a3].forEach((a) => torre.registrar(a));

a1.pedirAterrizar();
// 🛬 IB123 aterrizando
// 📻 [VY456] Aviso: IB123 está usando la pista
// 📻 [UX789] Aviso: IB123 está usando la pista

a2.pedirAterrizar();
// ⛔ VY456: pista ocupada, espere

a1.liberarPista();
// ✅ IB123 libera la pista
// 📻 [VY456] Aviso: pista libre
// 📻 [UX789] Aviso: pista libre

a2.pedirAterrizar();
// 🛬 VY456 aterrizando
// 📻 [IB123] Aviso: VY456 está usando la pista
// 📻 [UX789] Aviso: VY456 está usando la pista

a3.liberarPista();
// ⚠ UX789 no está en la pista
