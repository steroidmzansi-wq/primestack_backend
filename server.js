// import express from "express";
// import mysql from "mysql2";
// import cors from "cors";
// import dotenv from "dotenv";

// const app = express();
// app.use(cors());
// app.use(express.json());
// dotenv.config();

// // Connect to MySQL (new database)
// const db = mysql.createConnection({
//   host: process.env.Host,
//   user: process.env.User,
//   password: process.env.Password,
//   database: process.env.Database, // new database
// });

// db.connect((err) => {
//   if (err) {
//     console.error("Database connection failed:", err);
//   } else {
//     console.log("Connected to MySQL!");
//   }
// });

// // GET all products
// app.get("/products", (req, res) => {
//   const sql = "SELECT Title FROM products";

//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ error: err.message });
//     }

//     // Optional: Fill empty FullDescription with Description
//     const updatedResults = results.map((product) => {
//       if (!product.FullDescription || product.FullDescription.trim() === "") {
//         product.FullDescription = product.Description;
//       }
//       return product;
//     });

//     res.json(updatedResults); // send JSON once
//     console.log(updatedResults);
//   });
// });

// const PORT = 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
