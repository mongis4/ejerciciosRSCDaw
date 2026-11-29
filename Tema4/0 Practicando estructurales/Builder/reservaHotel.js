class Reserva {
  constructor(builder) {
    this.cliente = builder.cliente;
    this.noches = builder.noches;
    this.extras = builder.extras;
    /* this.desayuno = builder.desayuno;
    this.parking = builder.parking;
    this.camaExtra = builder.camaExtra;
    this.salidaTardia = builder.salidaTardia; */
  }
  resumen() {
    const noches = this.noches > 1 ? "noches" : "noche";
    /* const desayuno = this.desayuno ? "desayuno," : "";
    const parking = this.parking ? "parking," : "";
    const camaExtra = this.camaExtra ? "cama extra," : "";
    const salidaTardia = this.salidaTardia ? "salida tardía," : ""; */
    const hayExtras = this.extras.length <= 0 ? "sin extras" : "";
    const totalExtras = this.extras.reduce(
      (acc, e) => (e.porNoche ? acc + e.precio * this.noches : acc + e.precio),
      0,
    );
    const subtotal = this.noches * 80 + totalExtras;
    /* const total =
      80 * this.noches +
      (desayuno ? 10 * this.noches : 0) +
      (parking ? 5 * this.noches : 0) +
      (camaExtra ? 20 * this.noches : 0) +
      (salidaTardia ? 15 : 0); */
    return `Reserva ${this.cliente} . ${this.noches} ${noches} . ${hayExtras} ${this.extras.map((e) => e.nombre).join(", ")} . Total: ${subtotal}`;
    //return `Reserva: ${this.cliente} . ${this.noches} ${noches} ${extras} ${desayuno} ${parking} ${camaExtra} ${salidaTardia} Total: ${total}`;
  }
}

class ReservaBuilder {
  constructor(cliente, noches) {
    this.cliente = cliente; // obligatorio
    this.noches = noches; // obligatorio
    this.extras = [];
  }
  conDesayuno() {
    this.extras.push({ nombre: "desayuno", precio: 10, porNoche: true });
    return this;
  }
  conParking() {
    this.extras.push({ nombre: "parking", precio: 5, porNoche: true });
    return this;
  }
  conCamaExtra() {
    this.extras.push({ nombre: "cama extra", precio: 20, porNoche: true });
    return this;
  }
  conSalidaTardia() {
    this.extras.push({ nombre: "salida tardia", precio: 15, porNoche: false });
    return this;
  }

  build() {
    if (this.noches <= 0) throw new Error("Las noches deben ser al menos 1");
    return new Reserva(this);
  }
}

//Pruebas
const r1 = new ReservaBuilder("Ana", 3).conDesayuno().conParking().build();
console.log(r1.resumen());
// Reserva de Ana · 3 noches · desayuno, parking · Total: 285 €

const r2 = new ReservaBuilder("Leo", 1).build();
console.log(r2.resumen());
// Reserva de Leo · 1 noche · sin extras · Total: 80 €

const r3 = new ReservaBuilder("Eva", 2)
  .conCamaExtra()
  .conSalidaTardia()
  .conDesayuno()
  .build();
console.log(r3.resumen());
// Reserva de Eva · 2 noches · cama extra, salida tardía, desayuno · Total: 235 €

try {
  new ReservaBuilder("Max", 0).build();
} catch (e) {
  console.log(e.message); // Las noches deben ser al menos 1
}
