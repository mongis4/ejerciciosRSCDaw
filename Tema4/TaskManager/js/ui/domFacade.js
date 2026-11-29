export class DOMFacade {
  /* Eliminar: Esto esta bien aqui todo??? */
  static deleteTaskById(gestorTareas, cuerpoTabla, mensaje) {
    cuerpoTabla.addEventListener("click", (event) => {
      const boton = event.target.closest("button.eliminar"); // button.eliminar por si se añade algo nuevo como editar

      if (!boton || !cuerpoTabla.contains(boton)) return;

      const id = Number(boton.dataset.id);
      gestorTareas.removeTarea(id);
      console.log(`Tarea removida ${id}`);
      const tareas = gestorTareas.getTareas();
      DOMFacade.renderTasks(tareas, cuerpoTabla, mensaje);
    });
  }

  static renderTasks(taskArray, cuerpoTabla, mensaje) {
    cuerpoTabla.innerHTML = "";

    if (taskArray.length > 0) {
      mensaje.textContent = "";
    } else {
      mensaje.textContent = "No hay element";
    }

    taskArray.forEach((t) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${t.id}</td>
        <td>${t.titulo}</td>
        <td>${t.descripcion}</td>
        <td>${t.prioridad}</td>
        <td>${t.completada ? "Sí" : "No"}</td>
        <td>${new Date(t.fechaCreacion).toLocaleString("es-ES")}</td>
        <td><button class="eliminar" data-id="${t.id}" type="button">Eliminar</button></td>
      `;
      cuerpoTabla.appendChild(tr);
    });
  }
}
