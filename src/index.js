const parser = require("body-parser");
const express = require('express');
const app = express();
const port = 3000;
const mongoose = require("mongoose");
require('dotenv').config();

// DEBUG: Verificar que la variable de entorno se carga
console.log('MONGODB_URI:', process.env.MONGODB_URI);

if (!process.env.MONGODB_URI) {
    console.error('ERROR: MONGODB_URI no está definida en el archivo .env');
    process.exit(1);
}

// Middlewares
app.use(parser.urlencoded({ extended: false }));
app.use(parser.json());
app.use(express.json());

// Conexión a la base de datos
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("✅ Conexión exitosa a MongoDB"))
    .catch((error) => {
        console.log("❌ Error de conexión a MongoDB:", error.message);
    });

// Importar y usar rutas
const articuloRoutes = require("./routes/articuloRoutes");
app.use("/api", articuloRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({ message: "API de Artículos funcionando" });
});

// Conexión al puerto
app.listen(port, () => {
    console.log(`🚀 Servidor ejecutándose en puerto ${port}`);
});