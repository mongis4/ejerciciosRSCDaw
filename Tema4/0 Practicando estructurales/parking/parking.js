import { LIBRES } from "./constantes.js";

export class Parking {
  static instance = null;
  constructor() {
    if (Parking.instance !== null) {
      throw new Error("Usa Parking.getInstance()");
    }
    this.libres = LIBRES;
    this.vehiculos = new Map();
    this.tikets = [];
  }

  static getInstance() {
    if (Parking.instance === null) {
      Parking.instance = new Parking(); // ← AQUÍ se crea y se guarda
    }
    return Parking.instance;
  }

  entrar(matricula, tarifa, fecha) {
    if (this.vehiculos.has(matricula))
      throw new Error(`${matricula} ya está dentro`);
    if (libres <= 0) throw new Error("Parking completo");
    const datos = { tarifa: tarifa, entrada: fecha };
    this.vehiculos.set(matricula, datos);
  }

  salir(matricula, fecha) {
    if (!this.vehiculos.has(matricula))
      throw new Error(`${matricula} no está dentro`);
    const registroEntrada = this.vehiculos.get(matricula);
    const minutos = fecha - registroEntrada.fecha / 60000;
    const importe = tarifa * Math.trunc(minutos);
    const tiket = { matricula: matricula, minutos: minutos, importe: importe };
    this.tikets.push(tiket); //aqui deberas cambiar la accion para que la haga Strategy
    return tiket;
  }

  getVehiculo(matricula) {
    if (!this.vehiculos.has(matricula)) return null;
    const entrada = this.vehiculos.get(matricula).entrada;
    const tarifa = this.vehiculos.get(matricula).tarifa; //debera ser la funcion para cada tipo de entrada
    return { entrada: entrada, tarifa: tarifa };
  }

  anularEntrada(matricula) {
    //aqui tiene que entrar strategy tambien
  }

  anularSalida(matricula, datos) {}

  get libres() {
    return this.libres;
  }

  get recaudacion() {
    return this.tikets.reduce((acc, t) => acc + t.importe, 0);
  }

  ticketsJSON() {
    return JSON.stringify(this.tikets);
  }
}
