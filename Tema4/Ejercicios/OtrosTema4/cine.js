function puedeEntrar(persona, pelicula) {
  if (persona.pagado === false)
    return { ok: false, mensaje: "Entrada no pagada" };
  if (persona.edad < pelicula.edadMinima)
    return { ok: false, mensaje: "Edad insuficiente" };
  if (pelicula.butacasLibres === 0)
    return { ok: false, mensaje: "Sala completa" };
  return { ok: true, mensaje: "Puede entrar" };
}

const pelicula = {
  titulo: "Terror en el bosque",
  edadMinima: 16,
  butacasLibres: 3,
};
const salaLlena = { titulo: "Dibujos", edadMinima: 0, butacasLibres: 0 };

console.log(puedeEntrar({ nombre: "Ana", edad: 20, pagado: true }, pelicula));
// { ok: true, mensaje: "Puede entrar" }

console.log(puedeEntrar({ nombre: "Leo", edad: 16, pagado: true }, pelicula));
// { ok: true, mensaje: "Puede entrar" }   ← tiene justo 16

console.log(puedeEntrar({ nombre: "Iker", edad: 14, pagado: false }, pelicula));
// { ok: false, mensaje: "Entrada no pagada" }   ← le fallan dos cosas: ¿cuál gana?

console.log(puedeEntrar({ nombre: "Marta", edad: 14, pagado: true }, pelicula));
// { ok: false, mensaje: "Edad insuficiente" }

console.log(puedeEntrar({ nombre: "Unai", edad: 30, pagado: true }, salaLlena));
// { ok: false, mensaje: "Sala completa" }
