export class CourseService {
  constructor() {
    this.courses = new Map([
      [
        "course-02",
        {
          id: "course-02",
          title: "Desarrollo Web",
          availablePlaces: 3,
          price: 120,
        },
      ],
    ]);
  }

  findCourse(id) {
    return this.courses.get(id) ?? null;
  }

  reservePlace(id) {
    this.courses.get(id).availablePlaces--;
  }

  releasePlace(id) {
    this.courses.get(id).availablePlaces++;
  }
}
