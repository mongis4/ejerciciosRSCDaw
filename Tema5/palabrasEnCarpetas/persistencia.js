const CLAVE_USER = "user";
const CLAVE_PASS = "password";

function cargarDatos() {
  const usuario = localStorage.getItem(CLAVE_USER);
  const password = localStorage.getItem(CLAVE_PASS);

  const datos = {
    usuario: JSON.parse(usuario),
    password: JSON.parse(password),
  };
  return usuario ? datos : null;
}
function guardarDatos(usuario, password) {
  localStorage.setItem(CLAVE_USER, JSON.stringify(usuario));
  localStorage.setItem(CLAVE_PASS, JSON.stringify(password));
}
function restablecer() {
  localStorage.removeItem(CLAVE_USER);
  localStorage.removeItem(CLAVE_PASS);
}

export { CLAVE_USER, CLAVE_PASS, cargarDatos, guardarDatos, restablecer };
