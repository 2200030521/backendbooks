import axios from "axios";

const BASE = "http://localhost:3000";

/* Task 10 — Async/Await */
async function getAllBooks() {
  const res = await axios.get(`${BASE}/books`);
  console.log("All books:", res.data);
}

/* Task 11 — Promises */
function getByISBN() {
  axios
    .get(`${BASE}/books/isbn/111`)
    .then(res => console.log("ISBN search:", res.data))
    .catch(console.error);
}

/* Task 12 — Author */
async function getByAuthor() {
  const res = await axios.get(`${BASE}/books/author/John`);
  console.log("Author search:", res.data);
}

/* Task 13 — Title */
async function getByTitle() {
  const res = await axios.get(`${BASE}/books/title/Node Basics`);
  console.log("Title search:", res.data);
}

/* Run all */
getAllBooks();
getByISBN();
getByAuthor();
getByTitle();