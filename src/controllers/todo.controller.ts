import { Request, Response } from "express";

let todos: any[] = []; // временное хранилище в памяти

// Получить все задачи
export const getAllTodos = (req: Request, res: Response) => {
  res.json(todos);
};

// Создать новую задачу
export const createTodo = (req: Request, res: Response) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTodo = {
    id: Date.now().toString(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
};

// Обновить задачу
export const updateTodo = (req: Request, res: Response) => {
  const { id } = req.params;
  const { completed } = req.body;

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.completed = completed;
  res.json(todo);
};

// Удалить задачу
export const deleteTodo = (req: Request, res: Response) => {
  const { id } = req.params;

  todos = todos.filter((t) => t.id !== id);
  res.status(204).send();
};
