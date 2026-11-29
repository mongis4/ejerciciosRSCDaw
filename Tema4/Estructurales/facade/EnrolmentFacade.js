export class EnrolmentFacade {
  constructor({
    studentService,
    courseService,
    paymentService,
    notificationService,
    repository,
  }) {
    this.studentService = studentService;
    this.courseService = courseService;
    this.paymentService = paymentService;
    this.notificationService = notificationService;
    this.repository = repository;
  }

  enrolStudent(studentId, courseId) {
    // TODO 1: comprobar que el estudiante existe y está activo
    const elEstudiante = this.studentService.findStudent(studentId);
    if (elEstudiante === null) {
      return { success: false, message: "Estudiante inexistente" };
    }

    if (elEstudiante.active === false) {
      return { success: false, message: "Estudiante inactivo." };
    }

    // TODO 2: comprobar que el curso existe y tiene plazas
    const elCurso = this.courseService.findCourse(courseId);
    if (elCurso === null) {
      return { success: false, message: "Curso inexistente" };
    }
    if (elCurso.availablePlaces <= 0) {
      return { success: false, message: "Curso sin plazas" };
    }

    const costeCurso = elCurso.price;
    // TODO 3: impedir una matrícula duplicada
    if (this.repository.find(studentId, courseId) != null) {
      return { success: false, message: "Matrícula duplicada" };
    }
    // TODO 4: realizar el pago y comprobar su resultado
    let transactionId = "";
    const pago = this.paymentService.pay(studentId, costeCurso);
    if (!pago.success) {
      return { success: false, message: "Pago rechazado" };
    }

    const data = {
      studentId: studentId,
      courseId: courseId,
      transactionId: pago.transactionId,
    };
    // TODO 5: reservar plaza y guardar matrícula con transactionId
    this.courseService.reservePlace(courseId);
    this.repository.save(data);
    // TODO 6: enviar confirmación
    this.notificationService.sendConfirmation(elEstudiante, elCurso);
    // TODO 7: devolver { success, student, course, amountPaid }
    // Ante un error previsto, devolver { success: false, message }

    return {
      success: true,
      student: elEstudiante,
      course: elCurso,
      amountPaid: costeCurso,
      message: "Matrícula correcta",
    };
  }

  cancelEnrolment(studentId, courseId) {
    // TODO: buscar matrícula, devolver pago, liberar plaza,
    // eliminar matrícula y enviar notificación
    const matriculado = this.repository.find(studentId, courseId);
    if (matriculado === null) {
      return {
        success: false,
        message: "Cancelación de una matrícula inexistente",
      };
    }
    const elEstudiante = this.studentService.findStudent(studentId);
    const elCurso = this.courseService.findCourse(courseId);

    this.paymentService.refund(matriculado.transactionId);
    this.courseService.releasePlace(courseId);
    this.repository.delete(studentId, courseId);
    this.notificationService.sendCancellation(elEstudiante, elCurso);
    return {
      success: true,
      message: "Cancelación de una matrícula existente",
    };
  }
}
