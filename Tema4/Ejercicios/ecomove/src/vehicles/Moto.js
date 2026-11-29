import { Vehicle } from "./Vehicle.js";

export class Moto extends Vehicle {
  constructor(id, model) {
    super(id, model, 0.4);
  }
  getType() {
    return "moto";
  }
  getMinBattery() {
    return 30;
  }
  calculatePrice(minutes) {
    // 🔧 "Mínimo 10 minutos" no es sumar 4 €: es cobrar el MAYOR entre los minutos y 10
    const minutosFacturados = Math.max(minutes, 10);
    // 🔧 let, porque se modifica después (con const daba TypeError)
    let total = minutosFacturados * this.pricePerMinute;
    if (minutes > 60) {
      total *= 0.9; // -10 %
    }
    return Number(total.toFixed(2));
  }
}
