export class EnrolmentRepository {
  constructor() {
    this.items = new Map();
  }
  save(data) {
    this.items.set(`${data.studentId}:${data.courseId}`, data);
  }
  find(studentId, courseId) {
    return this.items.get(`${studentId}:${courseId}`) ?? null;
  }
  delete(studentId, courseId) {
    this.items.delete(`${studentId}:${courseId}`);
  }
}
