const express = require("express");
const fileUpload = require("express-fileupload");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(fileUpload());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "resume_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

app.post("/upload", (req, res) => {
  const { fullName, email, phone } = req.body;
  const resume = req.files.resume.data;

  db.query(
    "INSERT INTO resumes (fullName, email, phone, resume) VALUES (?, ?, ?, ?)",
    [fullName, email, phone, resume],
    (err) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.json({ message: "Resume uploaded successfully!" });
    }
  );
});

app.listen(5000, () => console.log("Server running on port 5000"));
