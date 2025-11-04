import express from "express";
import { sequelize } from "./config/db.js";
import { Book } from "./models/book.js";

const app = express();
app.use(express.json());


try {
  await sequelize.authenticate();
  console.log("Подключение успешно");
} catch (error) {
  console.error("Ошибка подключения: ", error);
}

// --- Маршруты ---

//гет
app.get("/books", async (req, res) => {
  console.log("GET /books вызван");
  try {
    const books = await Book.findAll();
    console.log("Найдено книг:", books.length);
    res.json(books);
  } catch (err) {
    console.error("Ошибка при GET /books:", err);
    res.status(500).json({ error: err.message });
  }
});



//пост
app.post("/books", async (req, res) => {
  const { title, author, year } = req.body;
  const newBook = await Book.create({ title, author, year });
  res.json(newBook);
});

//пут
app.put("/books/:id", async (req, res) => {
  const { id } = req.params;
  const { title, author, year } = req.body;
  await Book.update({ title, author, year }, { where: { id } });
  res.json({ message: "Книга обновлена" });
});

//делит
app.delete("/books/:id", async (req, res) => {
  const { id } = req.params;
  await Book.destroy({ where: { id } });
  res.json({ message: "Книга удалена" });
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
