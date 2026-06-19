import fs from "fs";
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

const SUPPORTED_IMAGE_EXTENSIONS = [
  "avif",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "gif",
];

function normalizeName(value) {
  return value
    .toString()
    .trim()
    .replace(/[^a-zA-Z0-9_]/g, "_")
    .toLowerCase();
}

function findImageUrl(product) {
  if (!product) return null;
  if (product.imageUrl) return product.imageUrl;
  if (product.image) {
    return product.image.startsWith("http")
      ? product.image
      : `http://localhost:5000/images/${product.image}`;
  }

  const rawName = product.Title || product.title || product.name || "";
  const normalized = normalizeName(rawName);
  if (!normalized) return null;

  for (const ext of SUPPORTED_IMAGE_EXTENSIONS) {
    const fileName = `${normalized}.${ext}`;
    const fullPath = path.join(__dirname, "images", fileName);
    if (fs.existsSync(fullPath)) {
      return `http://localhost:5000/images/${fileName}`;
    }
  }

  return null;
}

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

    const products = results.map((product) => ({
      ...product,
      imageUrl: findImageUrl(product),
    }));

    res.json(products);
  });
});

app.get("/schema", (req, res) => {
  db.query("DESCRIBE products", (err, results) => {
    if (err) throw err;

    res.json(results);
  });
});

app.get("/products/:productId", (req, res) => {
  const productId = req.params.productId;

  db.query(
    "SELECT * FROM products WHERE id = ?",
    [productId],
    (err, results) => {
      if (err) throw err;

      if (!results.length) {
        return res.status(404).json({ error: "Product not found" });
      }

      const product = {
        ...results[0],
        imageUrl: findImageUrl(results[0]),
      };

      res.json(product);
      console.log(product);
    },
  );
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
