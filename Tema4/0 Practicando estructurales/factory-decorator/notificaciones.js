class Email {
  constructor(destino) {
    this.destino = destino;
  }
  enviar(mensaje) {
    return `📧 a ${this.destino}: ${mensaje}`;
  }
}

class Sms {
  constructor(destino) {
    this.destino = destino;
  }
  enviar(mensaje) {
    return `📱 a ${this.destino}: ${mensaje}`;
  }
}

class NotificacionFactory {
  static #tipos = { email: Email, sms: Sms };

  static crear(tipo, destino) {
    const Clase = NotificacionFactory.#tipos[tipo.toLowerCase()];
    if (!Clase) throw new Error(`Tipo desconocido: ${tipo}`);
    return new Clase(destino);
  }
}

class Urgente {
  constructor(notificacion) {
    this.notificacion = notificacion; // solo GUARDA lo que envuelve
  }
  enviar(mensaje) {
    // cambia el mensaje y se lo pasa a la de dentro
    return this.notificacion.enviar(`🚨 URGENTE: ${mensaje}`);
  }
}

class ConFirma {
  constructor(notificacion, firma) {
    this.notificacion = notificacion;
    this.firma = firma;
  }
  enviar(mensaje) {
    return this.notificacion.enviar(`${mensaje} — ${this.firma}`);
  }
}

class EnMayusculas {
  constructor(notificacion) {
    this.notificacion = notificacion;
  }
  enviar(mensaje) {
    return this.notificacion.enviar(mensaje.toUpperCase());
  }
}

const email = NotificacionFactory.crear("email", "ana@correo.com");
const sms = NotificacionFactory.crear("SMS", "600123123");

console.log(email.enviar("Hola"));
// 📧 a ana@correo.com: Hola
console.log(sms.enviar("Hola"));
// 📱 a 600123123: Hola

const importante = new Urgente(new ConFirma(email, "Raúl"));
console.log(importante.enviar("Examen el lunes"));
// 📧 a ana@correo.com: 🚨 URGENTE: Examen el lunes — Raúl

const grito = new EnMayusculas(new Urgente(sms));
console.log(grito.enviar("cuidado"));
// 📱 a 600123123: 🚨 URGENTE: CUIDADO

try {
  NotificacionFactory.crear("fax", "123");
} catch (e) {
  console.log(e.message); // Tipo desconocido: fax
}
