const Book = require("../models/Book");

const getBooks = async (req, res) => {
  try {
    const books = await Book.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch books" });
  }
};

const addBook = async (req, res) => {
  try {
    const { title, author, genre, publishedYear } = req.body;

    if (!title || !author || !genre || !publishedYear) {
      return res.status(400).json({ message: "All book fields are required" });
    }

    const book = await Book.create({
      title,
      author,
      genre,
      publishedYear,
      user: req.user._id,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: "Failed to add book" });
  }
};

const updateBook = async (req, res) => {
  try {
    const { title, author, genre, publishedYear } = req.body;

    const book = await Book.findOne({ _id: req.params.id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    book.title = title || book.title;
    book.author = author || book.author;
    book.genre = genre || book.genre;
    book.publishedYear = publishedYear || book.publishedYear;

    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: "Failed to update book" });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await Book.findOne({ _id: req.params.id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    await book.deleteOne();
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete book" });
  }
};

module.exports = {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
};

