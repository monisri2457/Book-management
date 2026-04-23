import { useEffect, useState } from "react";

const initialState = {
  title: "",
  author: "",
  genre: "",
  publishedYear: "",
};

function BookForm({ onSubmit, selectedBook, onCancel, loading }) {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedBook) {
      setFormData({
        title: selectedBook.title,
        author: selectedBook.author,
        genre: selectedBook.genre,
        publishedYear: selectedBook.publishedYear,
      });
    } else {
      setFormData(initialState);
    }
  }, [selectedBook]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.author || !formData.genre || !formData.publishedYear) {
      setError("All fields are required");
      return;
    }

    if (Number.isNaN(Number(formData.publishedYear))) {
      setError("Published year must be a number");
      return;
    }

    setError("");
    onSubmit({ ...formData, publishedYear: Number(formData.publishedYear) });

    if (!selectedBook) {
      setFormData(initialState);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>{selectedBook ? "Update Book" : "Add Book"}</h2>
      {error && <p className="error-message">{error}</p>}

      <input
        type="text"
        name="title"
        placeholder="Book Title"
        value={formData.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="author"
        placeholder="Author"
        value={formData.author}
        onChange={handleChange}
      />
      <input
        type="text"
        name="genre"
        placeholder="Genre"
        value={formData.genre}
        onChange={handleChange}
      />
      <input
        type="number"
        name="publishedYear"
        placeholder="Published Year"
        value={formData.publishedYear}
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : selectedBook ? "Update Book" : "Add Book"}
      </button>

      {selectedBook && (
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel Edit
        </button>
      )}
    </form>
  );
}

export default BookForm;

