import mongoose from "mongoose";
import Book from "../models/book.js";

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Ошибка получения книг" });
  }
};

export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Некорректный ID книги" });
    }
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Книга не найдена" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Ошибка получения книги" });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, publishedYear } = req.body ?? {};

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Некорректный ID книги" });
    }

    if (
      title === undefined &&
      author === undefined &&
      publishedYear === undefined
    ) {
      return res.status(400).json({
        message: "Необходимо указать хотя бы одно поле для обновления",
      });
    }

    const book = await Book.findByIdAndUpdate(
      id,
      { title, author, publishedYear },
      { new: true, runValidators: true },
    );

    if (!book) {
      return res.status(404).json({ message: "Книга не найдена" });
    }

    res.status(200).json(book);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res
        .status(400)
        .json({ message: "Некорректные данные для обновления книги" });
    }
    res.status(500).json({ message: "Ошибка обновления книги" });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Некорректный ID книги" });
    }

    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res.status(404).json({ message: "Книга не найдена" });
    }

    res.status(200).json({ message: "Книга успешно удалена" });
  } catch (error) {
    res.status(500).json({ message: "Ошибка удаления книги" });
  }
};
