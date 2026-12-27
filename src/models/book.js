import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 20,
  },
  author: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 20,
  },
  publishedYear: {
    type: Number,
    required: true,
  },
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
