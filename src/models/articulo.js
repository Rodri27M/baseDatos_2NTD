const mongoose = require("mongoose"); // importando el componente mogoose​
const articuloSchema = mongoose.Schema({
  titulo: {
    type: String,
    required: true,
  },
  autores: {
    type: String,
    required: true,
  },
  anoPublicacion: {
    type: Number,
    required: true,
  },
  resumen: {
    type: String,
    required: true
  },
  cantidadReferencias: {
     type: Number,
     required: true,
  },
  nombreBaseDato: {
     type: String,
     required: true,
  },
  nombreRevistaLibro: {
     type: String,
     required: true,
  },
  enlace: {
     type: String,
     required: true,
  },
  pdf: {
     type: String,
     required: true,
  }
});

module.exports = mongoose.model("Articulo", articuloSchema);