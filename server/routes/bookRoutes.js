const express = require("express");
const {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.route("/").get(getBooks).post(addBook);
router.route("/:id").put(updateBook).delete(deleteBook);

module.exports = router;

