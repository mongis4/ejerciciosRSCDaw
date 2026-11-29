import { Vehicle } from "./Vehicle.js";

export class Scooter extends Vehicle {
  constructor(id, model) {
    super(id, model, 0.25);
  }
  getType() {
    return "scooter";
  }
  getMinBattery() {
    return 20;
  }
  calculatePrice(minutes) {
    const desbloqueo = 1;
    // 🔧 Antes: (…).toFixed(2) + 1 → "2.50" + 1 = "2.501" (concatena strings)
    //    Primero se SUMA y al final se redondea UNA vez
    const total = desbloqueo + minutes * this.pricePerMinute;
    return Number(total.toFixed(2));
  }
}
