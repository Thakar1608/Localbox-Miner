export default function BookCard({ book, onDelete }) {
  return (
    <div className="card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.category}</p>
      <button onClick={() => onDelete(book.id)}>Delete</button>
    </div>
  );
}
 