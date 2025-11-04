// server.js
const express = require("express");
const app = express();

// Middleware: parse JSON bodies
app.use(express.json());

// Custom logging middleware
app.use((req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`[${req.method}] Request made to ${req.url} at ${time}`);
  next();
});

// In-memory notes data
let notes = [];
let nextId = 1;

// GET /notes - get all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// GET /notes/:id - get a single note by ID
app.get("/notes/:id", (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }
  res.json(note);
});

// POST /notes - create a new note
app.post("/notes", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const newNote = { id: nextId++, title, content };
  notes.push(newNote);
  res.status(201).json(newNote);
});

// PUT /notes/:id - update a note
app.put("/notes/:id", (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  note.title = title;
  note.content = content;
  res.json(note);
});

// DELETE /notes/:id - delete a note
app.delete("/notes/:id", (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  const deletedNote = notes.splice(index, 1);
  res.json({ message: "Note deleted", deletedNote: deletedNote[0] });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
