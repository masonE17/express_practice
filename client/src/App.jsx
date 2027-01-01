import "./App.css";
import { useState, useEffect } from "react";

export default function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  async function fetchBooks() {
    const response = await fetch("http://localhost:3000/books");
    if (!response.ok) {
      console.log("Failed to fetch books.");
      return;
    }
    const data = await response.json();
    setBooks(data);
  }

  async function addBook() {
    const response = await fetch("http://localhost:3000/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "The Great Gatsby", author: "F. Scott Fitzgerald" }),
    });
    if (!response.ok) {
      console.log("Failed to add book.");
      return;
    }
    const data = await response.json();
    console.log("Added book.");
    fetchBooks();
  }

  return (
    <div>
      <h1>Books</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author}
          </li>
        ))}
      </ul>
      <button onClick={addBook}>Add Book</button>
    </div>
  );
}