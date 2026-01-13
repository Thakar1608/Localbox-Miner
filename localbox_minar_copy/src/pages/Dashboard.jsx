import { useEffect, useState } from "react";
import { api } from "../api/api.js";

import BookCard from "../components/BookCard"

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      setError(`Failed to load books: ${err.message}. Is JSON Server running?`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id) => {
    try {
      await api.delete(`/books/${id}`);
      setBooks(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      alert("Delete failed");
      console.error(err);
    }
  };

  if (loading) return <h2>Loading books...</h2>;
  if (error)
    return (
      <div>
        <h2 style={{ color: "red" }}>{error}</h2>
        <button onClick={() => { setLoading(true); setError(""); fetchBooks(); }}>Retry</button>
      </div>
    );

  if (!books.length) return <h2>No books found. Add one from Manage Books.</h2>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px"
      }}
    >
      {books.map(book => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={deleteBook}
        />
      ))}
    </div>
  );
}
