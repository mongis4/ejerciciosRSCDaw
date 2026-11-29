export class FleetManager {
  // ===================== PARTE 1 · Singleton =====================
  static instance = null;

  constructor() {
    // 🔧 Era "instancia" (variable que no existe) → hay que leer la propiedad estática de la clase
    if (FleetManager.instance !== null) {
      throw new Error("Usa FleetManager.getInstance()");
    }
    // 🔧 Antes había un "return instance" aquí: todo lo de debajo NO se ejecutaba
    //    y los Map nunca se creaban. El constructor no necesita return.
    this.vehiculos = new Map(); // id → vehículo
    this.alquileresActivos = new Map(); // vehicleId → { user, startMinute }
    this.historial = []; // alquileres terminados
  }

  static getInstance() {
    // 🔧 Antes solo devolvía this.instance (null): nadie creaba la instancia
    if (FleetManager.instance === null) {
      FleetManager.instance = new FleetManager();
    }
    return FleetManager.instance;
  }

  addVehicle(vehicle) {
    // 🔧 Un Map no tiene includes(): se comprueba con has()
    if (this.vehiculos.has(vehicle.id)) {
      throw new Error(`El vehículo ${vehicle.id} ya existe`);
    }
    this.vehiculos.set(vehicle.id, vehicle);
  }

  getVehicle(id) {
    // 🔧 get() devuelve undefined si no existe → ?? lo convierte en null
    return this.vehiculos.get(id) ?? null;
  }

  removeVehicle(id) {
    // ✔ Tu versión era correcta; delete() ya devuelve true/false
    return this.vehiculos.delete(id);
  }

  getAvailable() {
    // 🔧 Faltaba this. y un Map no tiene filter(): primero se pasa a array
    return [...this.vehiculos.values()].filter((v) => v.canBeRented());
  }

  // ===================== PARTE 3 · Telemetría =====================
  syncTelemetry(telemetry) {
    let actualizados = 0;
    for (const vehiculo of this.vehiculos.values()) {
      try {
        const datos = telemetry.getTelemetry(vehiculo.id);
        vehiculo.battery = datos.battery;
        vehiculo.location = { lat: datos.lat, lng: datos.lng };
        actualizados++;
      } catch (error) {
        // Sin GPS (las bicis): se salta y seguimos con el siguiente
      }
    }
    return actualizados;
  }

  // ===================== PARTE 4 · Alquileres =====================
  startRental(vehicleId, user, startMinute) {
    // 🔧 Antes: const vehiculo = !this.vehiculos.get(...) → guardabas un BOOLEANO, no el vehículo
    const vehiculo = this.getVehicle(vehicleId);
    if (!vehiculo) {
      throw new Error(`El vehículo ${vehicleId} no existe`);
    }
    if (!vehiculo.canBeRented()) {
      throw new Error(`El vehículo ${vehicleId} no se puede alquilar`);
    }
    vehiculo.available = false;
    // 🔧 La clave es el vehículo (es lo que luego busca endRental), y el valor guarda usuario e inicio
    this.alquileresActivos.set(vehicleId, { user, startMinute });
  }

  endRental(vehicleId, endMinute) {
    // 🔧 Se comprueba en el Map de alquileres activos (antes: this.vehiculos.canBeRented → undefined)
    if (!this.alquileresActivos.has(vehicleId)) {
      throw new Error(`El vehículo ${vehicleId} no tiene alquiler activo`);
    }
    const alquilerActivo = this.alquileresActivos.get(vehicleId);
    const vehiculo = this.getVehicle(vehicleId);
    const minutos = endMinute - alquilerActivo.startMinute;

    // 🔧 Se guarda en el historial el REGISTRO completo, no el alquiler activo
    const registro = {
      vehicleId,
      type: vehiculo.getType(),
      user: alquilerActivo.user,
      minutes: minutos,
      price: vehiculo.calculatePrice(minutos), // ✔ precio polimórfico
    };
    this.historial.push(registro);

    vehiculo.available = true;
    this.alquileresActivos.delete(vehicleId); // 🔧 faltaba borrar el alquiler activo
    return registro;
  }

  getHistory() {
    // ✔ structuredClone funciona (copia profunda). [...this.historial] también valdría.
    return structuredClone(this.historial);
  }
}
