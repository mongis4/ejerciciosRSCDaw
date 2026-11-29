import { Activity } from "../composite/Activity.js";

export class LegacyActivityAdapter {
  constructor(legacyActivityAPI) {
    // TODO: guardar la instancia de la API adaptada
    this.legacyActivityAPI = legacyActivityAPI;
  }
  getActivities(codigo) {
    const objetoActividades =
      this.legacyActivityAPI.fetchActivitiesByCode(codigo);
    const tipos = {
      1: "lectura",
      2: "ejercicio",
      3: "examen",
    };
    const arrayObjetos = [];
    objetoActividades.forEach((a) => {
      const name = a.titulo_actividad;
      const estimatedMinutes = a.duracion_seg / 60;
      const type = tipos[a.categoria];
      const completed = a.hecho;

      const actividad = new Activity(name, estimatedMinutes, type);
      if (completed === 1) actividad.complete();
      arrayObjetos.push(actividad);
    });
    return arrayObjetos;
  }
}
