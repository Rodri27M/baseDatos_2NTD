const express = require("express");

const router = express.Router(); //manejador de rutas de express​

const articuloSchema = require("../models/articulo");
//Nuevo animal​
router.post("/articulo", (req, res) => {
    const articulo = articuloSchema(req.body);
    articulo
        .save()
        .then((data) => res.json(data))
        .catch((error) => res.json({ message: error }));
});
module.exports = router;