const dialogo = document.getElementById("dlgRegistro");
const form = document.getElementById("formRegistro");
const nick = document.getElementById("nick");
const pin = document.getElementById("pin");
const pin2 = document.getElementById("pin2");

// TODO 10: abre el diálogo y, al enviar el formulario, valida con el API de validación:
//  - nick: mínimo 3 caracteres (sin contar espacios de los lados)
//  - PIN: exactamente 4 dígitos
//  - los dos PIN iguales
// Si todo está bien: cierra el diálogo y llama a alEntrar(nickSinEspacios).
// Los errores tienen que desaparecer cuando el usuario corrige.
export function pedirRegistro(alEntrar) {
  // Escribe aquí tu código
  dialogo.showModal();
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (nick.value.trim().length < 3) {
      nick.setCustomValidity("Mínimo 3 caracteres");
    } else {
      nick.setCustomValidity("");
    }
    if (!/^\d{4}$/.test(pin.value)) {
      pin.setCustomValidity("El PIN debe tener exactamente 4 dígitos");
    } else {
      pin.setCustomValidity("");
    }
    if (pin2.value !== pin.value) {
      pin2.setCustomValidity("El pin2 debe coincidir con pin");
    } else {
      pin2.setCustomValidity("");
    }
    if (!form.reportValidity()) return;

    dialogo.close();
    alEntrar(nick.value.trim());
  });

  form.addEventListener("input", () => {
    nick.setCustomValidity("");
    pin.setCustomValidity("");
    pin2.setCustomValidity("");
  });
}
