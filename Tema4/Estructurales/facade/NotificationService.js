export class NotificationService {
  sendConfirmation(student, course) {
    console.log(`Confirmación enviada a ${student.name}`);
  }
  sendCancellation(student, course) {
    console.log(`Cancelación enviada a ${student.name}`);
  }
}
