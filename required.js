const express = require('express');
const app = express();
const PORT = 3000;
// Middleware to parse JSON bodies
app.use(express.json());
// In-memory student data
let students = [
  { id: 1, name: "Alice", age: 20, course: "Math" },
  { id: 2, name: "Bob", age: 22, course: "Physics" },
];
// Helper to generate new ID
const getNextId = () => {
  return students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
};
// GET all students
app.get('/students', (req, res) => {
  res.json(students);
});
// GET student by ID
// GET student by ID
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});
// POST create new student
app.post('/students', (req, res) => {
const { name, age, course } = req.body;
  if (!name || !age || !course) {
    return res.status(400).json({ error: "Name, age, and course are required" });
  }
  const newStudent = {
    id: getNextId(),
    name,
    age,
    course
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});
// PUT update student by ID
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, course } = req.body;
  const studentIndex = students.findIndex(s => s.id === id);
  if (studentIndex === -1) {
    return res.status(404).json({ error: "Student not found" });
    }
  if (!name || !age || !course) {
    return res.status(400).json({ error: "Name, age, and course are required" });
  }
  students[studentIndex] = { id, name, age, course };
  res.json(students[studentIndex]);
});
// DELETE student by ID
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const studentIndex = students.findIndex(s => s.id === id);
  if (studentIndex === -1) {
    return res.status(404).json({ error: "Student not found" });
  }
  const deletedStudent = students.splice(studentIndex, 1);
  res.json({ message: "Student deleted", student: deletedStudent[0] });
});
// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  });