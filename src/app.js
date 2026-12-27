import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import usersRouter from "./routes/users.js";
import booksRouter from "./routes/books.js";
import cors from "cors";

const app = express();
const port = Number(process.env.PORT);

app.use("/", (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use(cors({ origin: /^http:\/\/localhost(?::\d+)?$/ }));
app.use(express.json());

app.use("/users", usersRouter);
app.use("/books", booksRouter);

app.get("/", (req, res) => {
  res.json({ message: "Library API" });
});

app.use("/", (req, res) => {
  res.status(404).json({ message: "Маршрут не найден" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Некорректный JSON" });
  }
  return res.status(500).json({ message: "Внутренняя ошибка сервера" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB подключен");

    app.listen(port, "127.0.0.1", () => {
      console.log(`Сервер запущен на 127.0.0.1:${port}`);
    });
  })
  .catch((error) => {
    console.error("Ошибка подключения к MongoDB:", error);
    process.exit(1);
  });
