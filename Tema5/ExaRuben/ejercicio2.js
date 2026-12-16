/**
 * ====================================================================
 * EXAMEN PRÁCTICO UT5 - PARTE 2 (6,67 Puntos / ~60 minutos)
 * Archivo: ejercicio2.js
 * Tema: Recepción de Citas Médicas (Formularios, Eventos y Delegación)
 * ====================================================================
 *
 * INSTRUCCIONES:
 * Resuelve la interacción dinámica en las secciones indicadas con // TODO.
 * Dispones de clases CSS predefinidas en style.css (.is-invalid, .is-valid,
 * .visible, .badge-pendiente, .badge-atendida, .badge-urgente, etc.).
 */

"use strict";

// ====================================================================
// CONSTANTES Y SELECTORES DEL DOM
// ====================================================================
// Código de paciente: prefijo 'PAC-' seguido de exactamente 5 dígitos
const REGEX_CODIGO_PACIENTE = /^PAC-\d{5}$/;

const formCita = document.getElementById("formCita");
const codigoInput = document.getElementById("codigoPaciente");
const nombreInput = document.getElementById("nombrePaciente");
const especialidadSelect = document.getElementById("especialidad");
const checkUrgente = document.getElementById("checkUrgente");

const errorCodigo = document.getElementById("errorCodigo");
const errorNombre = document.getElementById("errorNombre");
const errorEspecialidad = document.getElementById("errorEspecialidad");

const btnLimpiar = document.getElementById("btnLimpiar");
const cuerpoTablaCitas = document.getElementById("cuerpoTablaCitas");
const mensajeVacio = document.getElementById("mensajeVacio");
const contadorCitas = document.getElementById("contadorCitas");

// ====================================================================
// TAREA 1: VALIDACIÓN EN TIEMPO REAL - 2,00 pts
// ====================================================================

/**
 * Pistas visuales (style.css):
 * - Conforme: añadir .is-valid (retirar .is-invalid) y ocultar aviso (.visible)
 * - No conforme: añadir .is-invalid (retirar .is-valid) y mostrar aviso (.visible)
 */

function validarCodigo() {
  // TODO: Validar formato del código de paciente y sincronizar estado visual
  const valido = REGEX_CODIGO_PACIENTE.test(codigoInput.value);

  codigoInput.classList.toggle("is-valid", valido);
  codigoInput.classList.toggle("is-invalid", !valido);
  errorCodigo.classList.toggle("visible", !valido);

  return valido;
}

function validarNombre() {
  // TODO: Exigir nombre significativo (mínimo 3 caracteres legibles) y sincronizar estado visual
  const nombre = nombreInput.value;
  if (nombre.trim().length >= 3) {
    nombreInput.classList.add("is-valid");
    nombreInput.classList.remove("is-invalid");
    errorNombre.classList.remove("visible");
    return true;
  }
  nombreInput.classList.remove("is-valid");
  nombreInput.classList.add("is-invalid");
  errorNombre.classList.add("visible");
  return false;
}

function validarEspecialidad() {
  // TODO: Comprobar selección de servicio médico y sincronizar estado visual
  const servicio = especialidadSelect.value;
  if (servicio.trim().length <= 0) {
    especialidadSelect.classList.add("is-invalid");
    especialidadSelect.classList.remove("is-valid");
    errorEspecialidad.classList.add("visible");
    return false;
  } else {
    especialidadSelect.classList.add("is-valid");
    especialidadSelect.classList.remove("is-invalid");
    errorEspecialidad.classList.remove("visible");
    return true;
  }
}

// TODO: Conectar los controles de entrada para disparar su validación inmediata al interactuar

// ====================================================================
// TAREA 2: ENVÍO DEL FORMULARIO Y ALTA EN LA TABLA - 1,50 pts
// ====================================================================

formCita.addEventListener("submit", (e) => {
  // TODO:
  // - Controlar el flujo natural de envío del formulario.
  // - Asegurar la validez simultánea de los tres campos antes de registrar.
  // - Incorporar la nueva fila (<tr>) al listado de espera (cuerpoTablaCitas) incluyendo:
  //     * Código, paciente, especialidad.
  //     * Prioridad (distintivo Urgente / Ordinaria según corresponda).
  //     * Estado inicial ("Pendiente").
  //     * Botones de gestión ("Atender" y "Cancelar").
  // - Dejar el formulario preparado para la siguiente admisión y refrescar la vista.
  e.preventDefault();
  const codigoValido = validarCodigo();
  const nombreValido = validarNombre();
  const especialidadValida = validarEspecialidad();

  if (codigoValido && nombreValido && especialidadValida) {
    const codigo = codigoInput.value.trim();
    const nombre = nombreInput.value.trim();
    const especialidad = especialidadSelect.value;
    const prioridad = checkUrgente.checked
      ? '<span class="badge-urgente">Urgente</span>'
      : '<span class="badge-ordinaria">Ordinaria</span>';

    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${codigo}</td>
                          <td>${nombre}</td>
                          <td>${especialidad}</td>
                          <td>${prioridad}</td>
                          <td><span class="estado badge-pendiente">Pendiente</span></td>
                          <td><button data-accion="atender">Atender</button><button data-accion="cancelar"">Cancelar</button></td>
                          `;
    cuerpoTablaCitas.appendChild(tr);
    limpiarFormulario();
    actualizarVistaTabla();
  }
});

// ====================================================================
// TAREA 3: DELEGACIÓN DE EVENTOS EN LA TABLA (tbody) - 2,50 pts
// ====================================================================
// ⚠️ REGLA: Centralizar la captura de acciones en el contenedor padre.

cuerpoTablaCitas.addEventListener("click", (e) => {
  // TODO: Discriminar la acción solicitada por el usuario sobre el turno:
  // - En caso de cancelación: retirar el registro del paciente del listado.
  // - En caso de atención: alternar cíclicamente el estado ("Pendiente" <-> "Atendida")
  //   junto con la etiqueta de su botón.
  // Mantener la vista de la tabla sincronizada tras cada alteración.
  const boton = e.target.closest("button");
  if (!boton) return;

  const fila = boton.closest("tr");
  const accion = boton.dataset.accion;

  if (accion === "cancelar") {
    fila.remove();
  } else if (accion === "atender") {
    const estado = fila.querySelector(".estado");
    const atendida = estado.classList.contains("badge-atendida");

    estado.classList.toggle("badge-atendida", !atendida);
    estado.classList.toggle("badge-pendiente", atendida);
    estado.textContent = atendida ? "Pendiente" : "Atendida";
    boton.textContent = atendida ? "Atender" : "Reabrir";
  }

  actualizarVistaTabla();
});

// ====================================================================
// TAREA 4: INTERACCIÓN Y ACCESIBILIDAD POR TECLADO - 0,67 pts
// ====================================================================

// TODO: Atajo global: permitir restablecer y limpiar el formulario al pulsar 'Escape'.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarFormulario();
  }
});

// ====================================================================
// FUNCIONES AUXILIARES SUMINISTRADAS
// ====================================================================

btnLimpiar.addEventListener("click", limpiarFormulario);

function limpiarFormulario() {
  formCita.reset();

  [codigoInput, nombreInput, especialidadSelect].forEach((input) => {
    input.classList.remove("is-valid", "is-invalid");
  });

  [errorCodigo, errorNombre, errorEspecialidad].forEach((msg) => {
    msg.classList.remove("visible");
  });
}

function actualizarVistaTabla() {
  const numCitas = cuerpoTablaCitas.querySelectorAll("tr").length;
  contadorCitas.textContent = `Total en lista: ${numCitas}`;
  mensajeVacio.style.display = numCitas === 0 ? "block" : "none";
}

// Inicializar estado visual al cargar la página
actualizarVistaTabla();
