// Modelo simples em memória
let tasks = [];
let nextId = 1;

class Task {
  constructor(title, description = '', completed = false) {
    this.id = nextId++;
    this.title = title;
    this.description = description;
    this.completed = completed;
  }
}

module.exports = { Task, tasks };
