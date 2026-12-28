import express from "express";
import {
  deleteBook,
  getBookById,
  getBooks,
  updateBook,
} from "../controllers/books.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/:id", getBookById);
router.patch("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;
