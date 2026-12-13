import { CAPACIDAD } from "./constantes.js";

export class Parking {
  static instance = null;
  constructor() {
    if (Parking.instance !== null) {
      throw new Error("Usa Parking.getInstance()");
    }
    this.capacidad = CAPACIDAD;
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
    if (this.libres <= 0) throw new Error("Parking completo");
    const datos = { tarifa: tarifa, entrada: fecha };
    this.vehiculos.set(matricula, datos);
  }

  salir(matricula, fecha) {
    if (!this.vehiculos.has(matricula))
      throw new Error(`${matricula} no está dentro`);
    const registroEntrada = this.vehiculos.get(matricula);
    const minutos = Math.round(fecha - registroEntrada.entrada) / 60000;
    const importe = registroEntrada.tarifa(minutos);
    const tiket = { matricula: matricula, minutos: minutos, importe: importe };
    this.tikets.push(tiket); //aqui deberas cambiar la accion para que la haga Strategy
    this.vehiculos.delete(matricula);
    return tiket;
  }

  getVehiculo(matricula) {
    if (!this.vehiculos.has(matricula)) return null;
    const entrada = this.vehiculos.get(matricula).entrada;
    const tarifa = this.vehiculos.get(matricula).tarifa; //debera ser la funcion para cada tipo de entrada
    return { entrada: entrada, tarifa: tarifa };
  }

  anularEntrada(matricula) {
    if (his.vehiculos.has(matricula)) {
      this.vehiculos.delete(matricula);
    }
  }

  anularSalida(matricula, datos) {
    this.vehiculos.set(matricula, datos);
    this.tikets.pop();
  }

  get libres() {
    return this.capacidad - this.vehiculos.size;
  }

  get recaudacion() {
    return this.tikets.reduce((acc, t) => acc + t.importe, 0);
  }

  ticketsJSON() {
    return JSON.stringify(this.tikets);
  }
}
