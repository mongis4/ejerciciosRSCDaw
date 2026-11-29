import { Module } from "./Module.js";

export class Course extends Module {
  constructor(name) {
    super(name);
    this.published = false;
  }
  publish() {
    this.published = true;
  }
  isPublished() {
    return this.published;
  }
  getName() {
    return this.name;
  }
}
