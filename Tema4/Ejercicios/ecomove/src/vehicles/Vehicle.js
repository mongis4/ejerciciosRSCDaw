// ✅ ARCHIVO DADO — no hace falta modificarlo
// Clase base "abstracta": no se puede instanciar directamente.
export class Vehicle {
  constructor(id, model, pricePerMinute) {
    if (new.target === Vehicle) throw new Error("Vehicle es abstracta");
    this.id = id;
    this.model = model;
    this.pricePerMinute = pricePerMinute;
    this.battery = 100; // %
    this.available = true; // false mientras está alquilado
    this.location = null; // { lat, lng } cuando llega telemetría
  }

  // Las subclases DEBEN sobrescribir estos tres:
  getType() {
    throw new Error("getType() no implementado");
  }
  getMinBattery() {
    throw new Error("getMinBattery() no implementado");
  }
  calculatePrice(minutes) {
    throw new Error("calculatePrice() no implementado");
  }

  canBeRented() {
    return this.available && this.battery >= this.getMinBattery();
  }

  toString() {
    return `[${this.id}] ${this.getType()} ${this.model} - batería ${this.battery}% - ${this.available ? "libre" : "ocupado"}`;
  }
}
