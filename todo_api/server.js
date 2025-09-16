import express from "express";

const app = express();
const PORT = 5000;
app.use(express.json());

let todos = [
  { id: 1, task: "Learn express", done: false },
  { id: 2, task: "Build API", done: false },
];

let nextId = 3;

//get all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

//get single todos
app.get("/api/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: "todo not found" });
  res.json(todo);
});

//create new todos
app.post("/api/todos", (req, res) => {
  const { task } = req.body;
  if (!task) res.status(400).json({ error: "task is required" });

  const newTodo = { id: nextId++, task, done: false }; //nextId++ is auto increment
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

//update todo
app.put("/api/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });

  todo.task = req.body.task || todo.task;
  todo.done = req.body.done ?? todo.done;
  res.json(todo);
});

//delete todo by id
app.delete("/api/todos/:id", (req, res) => {
  todos = todos.filter((t) => t.id !== parseInt(req.params.id));
  res.json({ msg: "todo deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
