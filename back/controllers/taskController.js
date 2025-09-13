const { Task, tasks } = require('../models/task');

// Listar todas as tarefas
exports.getAllTasks = (req, res) => {
  res.json(tasks);
};

// Criar nova tarefa
exports.createTask = (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: 'Título é obrigatório' });
  const task = new Task(title, description);
  tasks.push(task);
  res.status(201).json(task);
};

// Atualizar tarefa
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  const task = tasks.find(t => t.id == id);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada' });
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;
  res.json(task);
};

// Deletar tarefa
exports.deleteTask = (req, res) => {
  const { id } = req.params;
  const idx = tasks.findIndex(t => t.id == id);
  if (idx === -1) return res.status(404).json({ error: 'Tarefa não encontrada' });
  tasks.splice(idx, 1);
  res.status(204).send();
};
