import express from "express";
import jwt from "jsonwebtoken";
import { books, users } from "./data.js";
import { authenticate } from "./auth.js";

const app = express();
app.use(express.json());
//app.use(express.json());
/* ---------- GENERAL USERS ---------- */

// Task 1 — Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Task 2 — Get by ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  res.json(books[req.params.isbn] || "Not found");
});

// Task 3 — Get by Author
app.get("/books/author/:author", (req, res) => {
  const result = Object.values(books).filter(
    b => b.author === req.params.author
  );
  res.json(result);
});

// Task 4 — Get by Title
app.get("/books/title/:title", (req, res) => {
  const result = Object.values(books).filter(
    b => b.title === req.params.title
  );
  res.json(result);
});

// Task 5 — Get Reviews
app.get("/books/review/:isbn", (req, res) => {
  res.json(books[req.params.isbn]?.reviews || {});
});

// Task 6 — Register
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (users.find(u => u.username === username))
    return res.status(400).send("User exists");

  users.push({ username, password });
  res.send("User registered");
});

// Task 7 — Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.status(401).send("Invalid credentials");

  const token = jwt.sign({ username }, "secret");
  res.json({ token });
});

/* ---------- REGISTERED USERS ---------- */

// Task 8 — Add/Modify Review
app.post("/books/review/:isbn",  (req, res) => {
  const { review } = req.body;
  books[req.params.isbn].reviews[req.user] = review;
  res.send("Review added/updated");
});

// Task 9 — Delete Review
app.delete("/books/review/:isbn",  (req, res) => {
  delete books[req.params.isbn].reviews[req.user];
  res.send("Review deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));