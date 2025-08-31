// server.js
import express from "express";
import multer from "multer";
import path from "path";

const app = express();
const upload = multer({ dest: "assets/" }); // Carpeta donde se guardan las fotos

app.post("/upload", upload.array("files"), (req, res) => {
  res.json({ message: "Fotos subidas correctamente", files: req.files });
});

app.listen(3000, () => console.log("Servidor escuchando en http://localhost:3000"));
