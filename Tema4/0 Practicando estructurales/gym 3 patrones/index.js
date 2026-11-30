import { Gimnasio } from "./gimnasio.js";
import { Socio } from "./socio.js";
import { CuotaBasica } from "./cuotabasica.js";
import { ConTaquilla } from "./contaquilla.js";
import { DescuentoEstudiante } from "./descuento.js";
import { ConEntrenador } from "./entrenador.js";

// ---------- A) Gimnasio ----------
const gym = Gimnasio.getInstance();
console.log(gym === Gimnasio.getInstance()); // true
try {
  new Gimnasio();
} catch (e) {
  console.log(e.message); // Usa Gimnasio.getInstance()
}

// ---------- B) Cuotas ----------
const ana = new Socio("Ana", new ConTaquilla(new CuotaBasica()));
const leo = new Socio(
  "Leo",
  new DescuentoEstudiante(new ConEntrenador(new CuotaBasica())),
);
const eva = new Socio("Eva", new CuotaBasica());

[ana, leo, eva].forEach((s) => gym.altaSocio(s));
try {
  gym.altaSocio(ana);
} catch (e) {
  console.log(e.message); // Ana ya es socio
}

console.log(ana.resumen()); // Ana · Básica + taquilla · 35 €
console.log(leo.resumen()); // Leo · Básica + entrenador (-20 % estudiante) · 40 €
console.log(eva.resumen()); // Eva · Básica · 30 €
console.log(gym.ingresosMensuales()); // 105

// ---------- C) Avisos ----------
gym.suscribir(ana);
gym.suscribir(leo);
gym.publicarClase("Yoga");
// 📩 Ana: nueva clase de Yoga
// 📩 Leo: nueva clase de Yoga

gym.desuscribir(ana);
gym.publicarClase("Spinning");
// 📩 Leo: nueva clase de Spinning
