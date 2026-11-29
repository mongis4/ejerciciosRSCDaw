export class LegacyActivityAPI {
  constructor() {
    // Actividades guardadas por código de asignatura, con el formato antiguo
    this.data = {
      DWEC: [
        {
          titulo_actividad: "Variables y constantes",
          duracion_seg: 1800,
          categoria: 1,
          hecho: 1,
        },
        {
          titulo_actividad: "Ejercicios de funciones",
          duracion_seg: 2700,
          categoria: 2,
          hecho: 0,
        },
        {
          titulo_actividad: "Examen UT2",
          duracion_seg: 3600,
          categoria: 3,
          hecho: 0,
        },
      ],
      DIW: [
        {
          titulo_actividad: "Introducción a CSS Grid",
          duracion_seg: 1200,
          categoria: 1,
          hecho: 1,
        },
        {
          titulo_actividad: "Maquetar una landing",
          duracion_seg: 5400,
          categoria: 2,
          hecho: 0,
        },
      ],
    };
  }

  // Devuelve las actividades antiguas de una asignatura
  fetchActivitiesByCode(codigo) {
    const actividades = this.data[codigo];
    if (!actividades) throw new Error("Código de asignatura no encontrado");
    return actividades;
  }
}
