export class StudentService {
  constructor() {
    this.students = new Map([
      ["student-10", { id: "student-10", name: "Lucía", active: true }],
      ["student-11", { id: "student-11", name: "Mario", active: false }],
    ]);
  }

  findStudent(id) {
    return this.students.get(id) ?? null;
  }
}
