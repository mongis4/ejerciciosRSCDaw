export class TelemetryAdapter {
  constructor(legacyGpsApi) {
    this.legacyGpsApi = legacyGpsApi; // ✔ inyectada, no se hace new aquí
  }

  getTelemetry(vehicleId) {
    const data = this.legacyGpsApi.fetchStatus(vehicleId);
    if (!data) throw new Error(`Sin datos de telemetría para ${vehicleId}`);

    // 🔧 coords es un STRING: data.coords[0] es el carácter "4", no la latitud
    const [lat, lng] = data.coords.split(",").map(Number);

    return {
      lat,
      lng,
      // 🔧 0.15 * 100 = 15.000000000000002 → Math.round para el % entero
      battery: Math.round(data.batt * 100),
      // 🔧 La velocidad no tiene nada que ver con ts; y se pide 1 decimal (Math.round lo quita)
      speedKmh: Number((data.speedMph * 1.609344).toFixed(1)),
      // 🔧 ts está en segundos; Date espera milisegundos → * 1000, y crear un Date
      updatedAt: new Date(data.ts * 1000),
    };
  }
}
