import { Scooter } from "./Scooter.js";
import { Moto } from "./Moto.js";
import { Bike } from "./Bike.js";

export class VehicleFactory {
  // 🔧 Además del prefijo, la tabla guarda la CLASE: la factory tiene que crear vehículos
  tipos = new Map([
    ["scooter", { clase: Scooter, prefijo: "SCO" }],
    ["bike", { clase: Bike, prefijo: "BIK" }],
    ["moto", { clase: Moto, prefijo: "MOT" }],
  ]);

  contadores = new Map([
    ["scooter", 1],
    ["bike", 1],
    ["moto", 1],
  ]);

  create(type, model) {
    const tipoMinus = type.toLowerCase();
    // 🔧 tipos y contadores son propiedades → this.tipos, this.contadores
    if (!this.tipos.has(tipoMinus)) {
      throw new Error(`Tipo de vehículo desconocido: ${type}`);
    }
    const { clase, prefijo } = this.tipos.get(tipoMinus);
    const numero = this.contadores.get(tipoMinus);
    this.contadores.set(tipoMinus, numero + 1);

    // 🔧 Antes devolvías el id (un string). Hay que devolver el VEHÍCULO
    return new clase(`${prefijo}-${numero}`, model);
  }
}
