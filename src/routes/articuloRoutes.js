const express = require("express");
const router = express.Router();
const Articulo = require("../models/articulo");

router.post("/articulos", (req, res) => {
  const articulo = new Articulo(req.body);
  articulo
    .save()
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});

router.get("/articulos", (req, res) => {
  Articulo.find()
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});

router.get("/articulos/:id", (req, res) => {
  Articulo.findById(req.params.id)
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ message: error.message }));
});

router.put("/articulos/:id", (req, res) => {
  Articulo.updateOne({ _id: req.params.id }, { $set: req.body })
    .then((data) => res.json(data))
    .catch((error) => res.status(400).json({ message: error.message }));
});

router.delete("/articulos/:id", (req, res) => {
  Articulo.deleteOne({ _id: req.params.id })
    .then(() => res.json({ message: "Artículo eliminado" }))
    .catch((error) => res.status(500).json({ message: error.message }));
});

module.exports = router;
