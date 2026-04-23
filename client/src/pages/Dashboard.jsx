import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [booksLoading, setBooksLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      setBooksLoading(true);
      const { data } = await api.get("/books");
      setBooks(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load books");
    } finally {
      setBooksLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setError("");
      setMessage("");

      if (selectedBook) {
        await api.put(`/books/${selectedBook._id}`, formData);
        setMessage("Book updated successfully");
      } else {
        await api.post("/books", formData);
        setMessage("Book added successfully");
      }

      setSelectedBook(null);
      fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save book");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      setMessage("");
      await api.delete(`/books/${id}`);
      setMessage("Book deleted successfully");
      fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete book");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Book Dashboard</h1>
          <p className="muted-text">Welcome, {user.name || "User"}</p>
        </div>
        <button type="button" className="secondary-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-grid">
        <BookForm
          onSubmit={handleSubmit}
          selectedBook={selectedBook}
          onCancel={() => setSelectedBook(null)}
          loading={loading}
        />
        <BookList books={books} onEdit={setSelectedBook} onDelete={handleDelete} loading={booksLoading} />
      </div>
    </div>
  );
}

export default Dashboard;

