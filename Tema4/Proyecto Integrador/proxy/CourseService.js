export class CourseService {
  constructor() {
    this.courses = new Map();
  }

  addCourse(courseId, course) {
    if (!this.courses.has(courseId)) {
      this.courses.set(courseId, course);
    }
  }

  getCourses() {
    if (this.courses.size !== 0) {
      return this.courses;
    }
  }

  getCourse(courseId) {
    console.log(`Consultando el curso ${courseId}`);
    const course = this.courses.get(courseId);
    if (!course) throw new Error("Curso no encontrado");
    return course;
  }
  publishCourse(courseId) {
    const course = this.courses.get(courseId);
    if (!course) throw new Error("Curso no encontrado");
    course.publish();
    return course;
  }
}
