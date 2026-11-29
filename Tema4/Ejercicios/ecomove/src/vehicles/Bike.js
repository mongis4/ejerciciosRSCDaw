// ✅ ARCHIVO DADO — úsalo como EJEMPLO para Scooter y Moto
import { Vehicle } from "./Vehicle.js";

export class Bike extends Vehicle {
  constructor(id, model) {
    super(id, model, 0.1); // 0,10 €/min
  }
  getType() {
    return "bike";
  }
  getMinBattery() {
    return 0; // es mecánica: no necesita batería
  }
  calculatePrice(minutes) {
    return Number((minutes * this.pricePerMinute).toFixed(2));
  }
}
