import mysql from "mysql";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/images", express.static(path.join(__dirname, "images")));

const db = mysql.createConnection({
  host: process.env.Host,
  user: process.env.User,
  password: process.env.Password,
  database: process.env.Database, // new database
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connected!");
});

app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) throw err;

    res.json(results);
  });
});

app.get("/schema", (req, res) => {
  db.query("DESCRIBE products", (err, results) => {
    if (err) throw err;

    res.json(results);
  });
});

app.get("/products/:productId", (req, res) => {
  let productId = req.params.productId;

  db.query(
    "SELECT * FROM products WHERE id = ?",
    [productId],
    (err, results) => {
      if (err) throw err;

      res.json(results);
      console.log(results[0]);
    }
  );
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
