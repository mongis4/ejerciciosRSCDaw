export class CourseServiceProxy {
  constructor(service, user) {
    this.service = service;
    this.user = user;
    this.cache = new Map();
    this.accessLog = [];
  }
  getCourse(courseId) {
    let curso;
    if (this.cache.has(courseId)) {
      curso = this.cache.get(courseId);
    } else {
      curso = this.service.getCourse(courseId);
      this.cache.set(courseId, curso);
    }

    const permiso = this.#isAllowedToRead(curso);
    this.#register("getCourse", courseId, permiso);
    if (!permiso) throw new Error("Permiso denegado");

    return curso;
  }
  publishCourse(courseId) {
    // TODO: registrar el intento
    const curso = this.service.getCourse(courseId);
    const daAlgunaAsignatura = curso.children.some(
      (modulo) => modulo.teacher === this.user.username,
    );

    const permiso =
      this.user.role === "admin" ||
      (this.user.role === "teacher" && daAlgunaAsignatura);

    this.#register("publishCourse", courseId, permiso);
    // TODO: permitir la operación únicamente al rol admin
    // TODO: llamar al servicio real
    if (!permiso) {
      throw new Error("Permiso denegado");
    }
    const resultado = this.service.publishCourse(courseId);
    this.cache.delete(courseId);
    return resultado;
  }
  getAccessLog() {
    // TODO: devolver una copia para evitar modificaciones externas
    const record = this.accessLog;
    return structuredClone(record);
  }
  #isAllowedToRead(curso) {
    if (this.user.role === "admin" || this.user.role === "teacher") return true;
    return curso.isPublished();
  }
  #register(action, courseId, allowed) {
    this.accessLog.push({
      date: new Date().toISOString(),
      user: this.user.username,
      action: action,
      courseId: courseId,
      allowed: allowed,
    });
  }
}
