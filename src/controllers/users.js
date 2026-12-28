import mongoose from "mongoose";
import User from "../models/user.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Ошибка получения пользователей" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Некорректный ID пользователя" });
    }
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Ошибка получения пользователя" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, lastname, username } = req.body ?? {};

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Некорректный ID пользователя" });
    }

    if (
      name === undefined &&
      lastname === undefined &&
      username === undefined
    ) {
      return res.status(400).json({
        message: "Необходимо указать хотя бы одно поле для обновления",
      });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { name, lastname, username },
      { new: true, runValidators: true },
    );

    if (!user) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.status(200).json(user);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res
        .status(400)
        .json({ message: "Некорректные данные для обновления пользователя" });
    }
    res.status(500).json({ message: "Ошибка обновления пользователя" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Некорректный ID пользователя" });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.status(200).json({ message: "Пользователь успешно удален" });
  } catch (error) {
    res.status(500).json({ message: "Ошибка удаления пользователя" });
  }
};
