function BookList({ books, onEdit, onDelete, loading }) {
  return (
    <div className="card">
      <div className="section-header">
        <h2>Your Books</h2>
        <span>{books.length} total</span>
      </div>

      {loading ? (
        <p>Loading books...</p>
      ) : books.length === 0 ? (
        <p>No books found. Add your first book.</p>
      ) : (
        <div className="book-list">
          {books.map((book) => (
            <div className="book-item" key={book._id}>
              <div>
                <h3>{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>Genre: {book.genre}</p>
                <p>Year: {book.publishedYear}</p>
              </div>
              <div className="button-group">
                <button type="button" className="secondary-button" onClick={() => onEdit(book)}>
                  Edit
                </button>
                <button type="button" className="danger-button" onClick={() => onDelete(book._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;

