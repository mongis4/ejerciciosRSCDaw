// 🔒 SERVICIO REAL (no se puede modificar)
class ServicioTiempo {
  constructor() {
    this.llamadas = 0;
  }
  consultar(ciudad) {
    this.llamadas++;
    const temps = { bilbao: 14, madrid: 9, sevilla: 19, vigo: 12 };
    return `${ciudad}: ${temps[ciudad.toLowerCase()]} °C`;
  }
}

// TODO: la clase TiempoSeguro

class TiempoSeguro {
  constructor(servicio) {
    this.servicio = servicio;
    this.cache = new Map();
    this.historial = [];
  }
  consultar(ciudad) {
    if (this.cache.has(ciudad)) {
      const resultado = this.cache.get(ciudad);
      this.historial.push(ciudad);
      return `${resultado} (caché)`;
    }
    if (this.servicio.llamadas >= 3) {
      this.historial.push(ciudad);
      throw new Error("Límite de consultas alcanzado");
    }
    const consulta = this.servicio.consultar(ciudad);
    this.cache.set(ciudad, consulta);
    this.historial.push(ciudad);
    return consulta;
  }
}

// ---- Pruebas ----
const real = new ServicioTiempo();
const tiempo = new TiempoSeguro(real);

console.log(tiempo.consultar("Bilbao")); // Bilbao: 14 °C
console.log(tiempo.consultar("Bilbao")); // Bilbao: 14 °C (caché)
console.log(tiempo.consultar("Madrid")); // Madrid: 9 °C
console.log(tiempo.consultar("Sevilla")); // Sevilla: 19 °C
try {
  tiempo.consultar("Vigo");
} catch (e) {
  console.log(e.message); // Límite de consultas alcanzado
}
console.log(tiempo.consultar("Madrid")); // Madrid: 9 °C (caché)   ← la caché sigue funcionando
console.log(real.llamadas); // 3
console.log(tiempo.historial); // [ 'Bilbao', 'Bilbao', 'Madrid', 'Sevilla', 'Vigo', 'Madrid' ]
