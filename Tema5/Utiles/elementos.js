// Estilos
elemento.style.left = `${x}px`; // posición horizontal (requiere position distinto de static)
elemento.style.backgroundColor = "red"; // color de fondo
elemento.style.fontSize = "20px"; // tamaño de letra
elemento.style.display = "none"; // lo oculta sin dejar hueco
elemento.style.visibility = "hidden"; // lo oculta pero conserva el hueco
elemento.style.opacity = "0.5"; // transparencia, de 0 a 1
elemento.style.transform = "rotate(45deg)"; // lo gira 45 grados
elemento.style.transition = "top 1s"; // anima los cambios de top durante 1 s

// Contenido
elemento.textContent = "Hola"; // cambia el texto
elemento.innerHTML = "<b>Hola</b>"; // inserta HTML
input.value = ""; // vacía un campo de texto

// Atributos y datos
elemento.id = "caja"; // asigna el id
elemento.setAttribute("title", "Ayuda"); // crea o cambia un atributo
elemento.getAttribute("title"); // lee un atributo
elemento.removeAttribute("title"); // elimina un atributo
elemento.hidden = true; // oculta el elemento
boton.disabled = true; // desactiva el botón
elemento.dataset.puntos = "2"; // guarda el atributo data-puntos

// Crear, mover y borrar
const p = document.createElement("p"); // crea un <p>, aún fuera de la página
contenedor.append(p); // lo añade al final del contenedor
contenedor.prepend(p); // lo mueve al principio
otro.before(p); // lo mueve justo antes de "otro"
otro.after(p); // lo mueve justo después de "otro"
p.replaceWith(nuevo); // sustituye p por "nuevo"
p.remove(); // lo borra de la página
const copia = elemento.cloneNode(true); // copia el elemento con sus hijos

// Moverse por el árbol
elemento.parentElement; // el padre
elemento.children; // los hijos
elemento.nextElementSibling; // el hermano siguiente
elemento.previousElementSibling; // el hermano anterior
elemento.closest(".tablero"); // él mismo o el antecesor más cercano con esa clase

// Medidas y foco
elemento.offsetWidth; // ancho en px, con padding y borde
elemento.offsetHeight; // alto en px, con padding y borde

input.focus(); // pone el cursor en el campo

// 1. Colocar en un sitio aleatorio sin que se salga
const maxX = contenedor.clientWidth - elemento.offsetWidth;
const maxY = contenedor.clientHeight - elemento.offsetHeight;
elemento.style.left = `${Math.random() * maxX}px`;
elemento.style.top = `${Math.random() * maxY}px`;

// 2. Saber si ha llegado al fondo (palabras que caen)
if (elemento.offsetTop + elemento.offsetHeight >= contenedor.clientHeight) {
  elemento.remove();
}

// 3. Centrarlo en el contenedor
elemento.style.left = `${(contenedor.clientWidth - elemento.offsetWidth) / 2}px`;
