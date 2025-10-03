const express = require("express");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

// إعداد PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// مسار افتراضي
app.get("/", (req, res) => {
  res.send("✅ السيرفر شغال بنجاح!");
});

// جلب كل المنتجات
app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("خطأ في قاعدة البيانات");
  }
});

// إضافة منتج جديد
app.post("/products", async (req, res) => {
  const { name, price } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *",
      [name, price]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("خطأ في إدخال البيانات");
  }
});

// تشغيل السيرفر
app.listen(port, () => {
  console.log(`✅ السيرفر يعمل على http://localhost:${port}`);
});
