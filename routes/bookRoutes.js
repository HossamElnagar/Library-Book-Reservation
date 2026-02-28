const express = require("express");
const router = express.Router();
const { reserveBooks, deleteBook, addBooks } = require("../controllers/bookController");

router.post("/books",addBooks)
router.post("/books/reserve", reserveBooks);
router.delete("/books/:id", deleteBook);

module.exports = router;
