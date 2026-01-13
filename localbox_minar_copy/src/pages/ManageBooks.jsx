import { useState } from "react";
import { api } from "../api/api.js";

export default function ManageBooks() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: ""
  });

  const submit = async () => {
    try {
      await api.post("/books", book);
      alert("Book Added");
      setBook({ title: "", author: "", category: "" });
    } catch (err) {
      alert("Failed to add book");
      console.error(err);
    }
  };

  return (
    <div className="card">
      <input
        placeholder="Title"
        value={book.title}
        onChange={e => setBook({ ...book, title: e.target.value })}
      />

      <input
        placeholder="Author"
        value={book.author}
        onChange={e => setBook({ ...book, author: e.target.value })}
      />

      <input
        placeholder="Category"
        value={book.category}
        onChange={e => setBook({ ...book, category: e.target.value })}
      />

      <button onClick={submit}>Add Book</button>
    </div>
  );
}
