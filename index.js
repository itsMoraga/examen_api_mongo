const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Conexión a MongoDB Atlas
mongoose.connect("mongodb+srv://ale:12345@cluster0.diiqdx9.mongodb.net/examen_web_mongo?retryWrites=true&w=majority")
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log(err));

// Modelo Producto
const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  precio: { type: Number, required: true, min: 1 },
  categoria: { type: String },
  stock: { type: Number, default: 10 }
});

const Producto = mongoose.model('Producto', productoSchema);

// POST /productos → Crear producto
app.post('/productos', async (req, res) => {
  try {
    const producto = await Producto.create(req.body);
    res.json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /productos → Listar productos
app.get('/productos', async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
});

app.listen(3001, () => console.log('Servidor Mongo corriendo en puerto 3001'));
