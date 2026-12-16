// TODO 9: abre el diálogo y valida al enviar con el API de validación:
//  - nick: de 3 a 10 caracteres (sin contar espacios de los lados)
//  - código: dos letras mayúsculas, un guion y tres números (AB-123)
//  - turno elegido
// Si todo está bien, cierra y llama a alEntrar(nick, turno).
// Los errores desaparecen cuando el usuario corrige.
export function pedirRegistro(alEntrar) {
  // Escribe aquí tu código
  const dialogo = document.getElementById("dlgRegistro");
  const form = document.getElementById("formRegistro");
  const nick = document.getElementById("nick");
  const codigo = document.getElementById("codigo");
  const turno = document.getElementById("turno");

  dialogo.showModal();

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // que no se recargue la página

    const nickLimpio = nick.value.trim();

    if (nickLimpio.length < 3 || nickLimpio.length > 10) {
      nick.setCustomValidity("El nick debe tener de 3 a 10 caracteres");
    } else {
      nick.setCustomValidity("");
    }

    // 2 mayúsculas, un guion y 3 números
    if (!/^[A-Z]{2}-\d{3}$/.test(codigo.value)) {
      codigo.setCustomValidity("Formato: AB-123");
    } else {
      codigo.setCustomValidity("");
    }

    // turno ya tiene "required" en el HTML, lo comprueba solo
    if (!form.reportValidity()) return;

    dialogo.close();
    alEntrar(nickLimpio, turno.value);
  });

  // al corregir, borro los errores
  form.addEventListener("input", () => {
    nick.setCustomValidity("");
    codigo.setCustomValidity("");
  });
}
